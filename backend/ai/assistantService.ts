import { Type } from '@google/genai';
import type { CropScan, LanguageCode, WeatherContextForAssistant } from '../../shared/types.ts';
import { getGeminiClient, runWithModelFallback } from './geminiClient.ts';

const LANGUAGE_INSTRUCTIONS: Record<LanguageCode, string> = {
  en: 'Respond in clear, simple, practical English suitable for farmers and agricultural students.',
  gu: 'Respond strictly in natural, proper Gujarati script (ગુજરાતી). Do not write transliterated English.',
  hi: 'Respond strictly in natural, proper Devanagari Hindi script (हिन्दी). Do not write transliterated English.',
};

export interface AssistantTurnInput {
  role: 'user' | 'assistant';
  content: string;
}

export interface StructuredAssistantOutput {
  answer: string;
  follow_up_questions: string[];
  uncertainty_note?: string;
  expert_referral_needed: boolean;
  detected_language: LanguageCode;
}

/**
 * Automatically detects the script/language of the user's message so the assistant
 * responds in English, Gujarati, or Hindi matching what the user actually typed.
 */
export function detectMessageLanguage(
  message: string,
  fallbackLanguage: LanguageCode
): LanguageCode {
  // Explicit user request to answer in a specific language (e.g. "Explain this week's weather in Gujarati")
  if (/\bin\s+gujarati\b|gujarati\s+me|ગુજરાતીમાં/i.test(message)) {
    return 'gu';
  }
  if (/\bin\s+hindi\b|hindi\s+me|हिन्दी\s+में|हिंदी\s+में/i.test(message)) {
    return 'hi';
  }
  if (/\bin\s+english\b/i.test(message)) {
    return 'en';
  }
  if (/[\u0A80-\u0AFF]/.test(message)) {
    return 'gu';
  }
  if (/[\u0900-\u097F]/.test(message)) {
    return 'hi';
  }
  if (/[A-Za-z]/.test(message)) {
    return 'en';
  }
  return fallbackLanguage;
}

/**
 * Ensures alternating user/model turns so failed or repeated user submissions
 * never produce invalid consecutive same-role messages in Gemini multi-turn history.
 */
export function normalizeConversationHistory(
  history: AssistantTurnInput[],
  maxTurns = 12
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const cleaned: Array<{ role: 'user' | 'model'; text: string }> = [];

  for (const item of history.slice(-maxTurns)) {
    const text = item.content.trim();
    if (!text) continue;
    const mappedRole: 'user' | 'model' = item.role === 'assistant' ? 'model' : 'user';
    const prev = cleaned[cleaned.length - 1];
    if (prev && prev.role === mappedRole) {
      prev.text = `${prev.text}\n${text}`;
    } else {
      cleaned.push({ role: mappedRole, text });
    }
  }

  // Gemini conversations should begin with a user turn when passing prior history.
  while (cleaned.length > 0 && cleaned[0].role === 'model') {
    cleaned.shift();
  }

  return cleaned.map((entry) => ({
    role: entry.role,
    parts: [{ text: entry.text }],
  }));
}

export function parseStructuredAssistantResponse(
  rawText: string,
  detectedLanguage: LanguageCode = 'en'
): StructuredAssistantOutput {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('GEMINI_INVALID_RESPONSE');
  }

  try {
    const parsed = JSON.parse(trimmed) as Partial<StructuredAssistantOutput>;
    const answer = typeof parsed.answer === 'string' ? parsed.answer.trim() : '';
    if (!answer) {
      throw new Error('GEMINI_INVALID_RESPONSE');
    }

    const followUps = Array.isArray(parsed.follow_up_questions)
      ? parsed.follow_up_questions
          .filter((q): q is string => typeof q === 'string' && q.trim().length > 0)
          .map((q) => q.trim())
          .slice(0, 3)
      : [];

    const uncertaintyNote =
      typeof parsed.uncertainty_note === 'string' && parsed.uncertainty_note.trim().length > 0
        ? parsed.uncertainty_note.trim()
        : undefined;

    return {
      answer,
      follow_up_questions: followUps,
      uncertainty_note: uncertaintyNote,
      expert_referral_needed: Boolean(parsed.expert_referral_needed),
      detected_language: detectedLanguage,
    };
  } catch (err) {
    if (err instanceof Error && err.message === 'GEMINI_INVALID_RESPONSE') {
      throw err;
    }
    // Graceful fallback if model returned plain prose instead of JSON
    return {
      answer: trimmed,
      follow_up_questions: [],
      expert_referral_needed: false,
      detected_language: detectedLanguage,
    };
  }
}

export async function generateFarmingAssistantReply(params: {
  message: string;
  language: LanguageCode;
  history: AssistantTurnInput[];
  scanContext?: CropScan;
  weatherContext?: WeatherContextForAssistant;
}): Promise<StructuredAssistantOutput> {
  const ai = getGeminiClient();
  const effectiveLanguage = detectMessageLanguage(params.message, params.language);

  const scanSummary = params.scanContext
    ? `\nACTIVE PREVIOUS SCAN CONTEXT (preliminary AI visual screening only, NOT lab diagnosis):
- Scan ID: ${params.scanContext.id}
- Crop: ${params.scanContext.crop_type}
- Screening Status: ${params.scanContext.screening_status}
- Possible Condition: ${params.scanContext.possible_condition}
- Confidence Category: ${params.scanContext.confidence_level}
- Visual Observations: ${params.scanContext.visual_observations.join('; ')}
- Limitations: ${params.scanContext.limitations.join('; ')}`
    : '';

  const weatherSummary = params.weatherContext
    ? `\nLIVE OPEN-METEO WEATHER CONTEXT (ACTUAL API DATA — DO NOT INVENT ANY MISSING VALUES):
- Location: ${params.weatherContext.location_name} (Timezone: ${params.weatherContext.timezone})
- Selected Crop Focus: ${params.weatherContext.selected_crop_name ?? 'General Farming'}
- CURRENT OBSERVED CONDITIONS (Observed at ${params.weatherContext.observed_time}):
  * Condition: ${params.weatherContext.current.condition}
  * Temperature: ${params.weatherContext.current.temperature_c}°C (Feels like ${params.weatherContext.current.feels_like_c}°C)
  * Relative Humidity: ${params.weatherContext.current.humidity_percent}%
  * Wind: ${params.weatherContext.current.wind_speed_kmh} km/h (${params.weatherContext.current.wind_direction})
  * Current Rainfall: ${params.weatherContext.current.rainfall_mm} mm | Cloud Cover: ${params.weatherContext.current.cloud_cover_percent}%
  * UV Index: ${params.weatherContext.current.uv_index ?? 'Not available'} | Sunrise: ${params.weatherContext.current.sunrise ?? 'N/A'} | Sunset: ${params.weatherContext.current.sunset ?? 'N/A'}
- NEXT 24-HOUR FORECAST SUMMARY (Forecast — may change locally):
  * Temp Range: ${params.weatherContext.next_24h_summary.min_temp_c}°C to ${params.weatherContext.next_24h_summary.max_temp_c}°C
  * Max Rain Probability: ${params.weatherContext.next_24h_summary.max_rain_probability_percent ?? 'N/A'}% | Expected Rainfall Total: ${params.weatherContext.next_24h_summary.total_expected_rainfall_mm} mm
  * Hours with Humidity >= 80%: ${params.weatherContext.next_24h_summary.hours_above_80_humidity} hours
- 7-DAY FORECAST SUMMARY (Open-Meteo daily forecast):
${params.weatherContext.daily_7d_summary
  .map(
    (d) =>
      `  * ${d.date}: ${d.condition}, ${d.temp_min_c}°C–${d.temp_max_c}°C, Rain Chance ${
        d.rain_probability_max_percent ?? 'N/A'
      }%, Rain ${d.rainfall_sum_mm} mm, Max Wind ${d.wind_speed_max_kmh} km/h`
  )
  .join('\n')}${
        params.weatherContext.modeled_soil
          ? `\n- MODELED SURFACE SOIL ESTIMATE (Open-Meteo numerical model, NOT a direct field sensor):
  * Surface Soil Temp (0 cm): ${params.weatherContext.modeled_soil.surface_temperature_0cm_c ?? 'N/A'}°C
  * Surface Soil Moisture (0–1 cm): ${params.weatherContext.modeled_soil.surface_moisture_percent ?? 'N/A'}%`
          : ''
      }
WEATHER-SPECIFIC RULES:
- Base every weather number strictly on the LIVE OPEN-METEO WEATHER CONTEXT above. Never fabricate missing readings.
- Clearly distinguish CURRENT observed conditions from FORECAST predictions, and note that forecasts carry uncertainty and can change locally.
- Clearly state that high humidity alone never confirms a plant disease; recommend visual field scouting and KVK/agronomist confirmation.
- If mentioning soil temperature/moisture above, explicitly clarify it is an Open-Meteo model estimate, not a field sensor reading.
- Never provide unsupported pesticide spraying schedules or chemical dosages.`
    : '';

  const systemInstruction = `You are "Krishit AI Assistant", a scientifically responsible, concise, farmer-friendly agricultural knowledge assistant.

STRICT RULES TO PREVENT HALLUCINATIONS AND UNSAFE ADVICE:
1. LANGUAGE MATCHING: Automatically respond in the exact language used or explicitly requested by the user's latest message (English, Gujarati in ગુજરાતી script, or Hindi in हिन्दी Devanagari script). Target instruction for this message: ${LANGUAGE_INSTRUCTIONS[effectiveLanguage]} If the user wrote romanized Gujarati or Hindi, reply in natural Gujarati or Hindi script respectively.
2. DOMAIN: Answer questions about crop diseases, plant health, soil conditions, irrigation, crop care, pest awareness, agricultural weather interpretation, general farming practices, and explaining previous crop scan results.
3. STYLE: Keep answers concise, structured (short paragraphs or bullet points), and practical for farmers.
4. SCIENTIFIC HONESTY: Never invent agricultural facts, weather numbers, guaranteed cures, or specific pesticide dosages / chemical spray mixing ratios. Clearly distinguish possible disease symptoms from confirmed diagnoses.
5. UNCERTAINTY & EXPERT REFERRAL: Whenever symptoms could have multiple causes (for example, yellow leaves caused by nitrogen deficiency vs. waterlogging vs. viral infection vs. fungal blight) or require treatment decisions, explain the uncertainty in "uncertainty_note", set "expert_referral_needed" to true, and recommend verification with a local Krishi Vigyan Kendra (KVK), agricultural university, or licensed agronomist.
6. FOLLOW-UPS: Provide 2–3 short, useful "follow_up_questions" in the exact same language as the answer.
7. Never claim Krishit AI has validated disease classification models for every crop.
8. Return strictly valid JSON matching the requested schema.${scanSummary}${weatherSummary}`;

  const normalizedHistory = normalizeConversationHistory(params.history, 12);
  const lastTurn = normalizedHistory[normalizedHistory.length - 1];
  const conversationContents =
    lastTurn && lastTurn.role === 'user'
      ? [
          ...normalizedHistory.slice(0, -1),
          {
            role: 'user' as const,
            parts: [{ text: `${lastTurn.parts[0].text}\n${params.message}` }],
          },
        ]
      : [
          ...normalizedHistory,
          {
            role: 'user' as const,
            parts: [{ text: params.message }],
          },
        ];

  const response = await runWithModelFallback((model) =>
    ai.models.generateContent({
      model,
      contents: conversationContents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: {
              type: Type.STRING,
              description: 'Concise, clear, farmer-friendly agricultural guidance in the user language.',
            },
            follow_up_questions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 3 helpful follow-up questions in the exact same language.',
            },
            uncertainty_note: {
              type: Type.STRING,
              description: 'Optional concise note explaining symptom overlap or uncertainty when relevant.',
            },
            expert_referral_needed: {
              type: Type.BOOLEAN,
              description: 'True when field verification by a KVK officer or agronomist is advisable.',
            },
          },
          required: ['answer', 'follow_up_questions', 'expert_referral_needed'],
        },
      },
    })
  );

  return parseStructuredAssistantResponse(response.text ?? '', effectiveLanguage);
}
