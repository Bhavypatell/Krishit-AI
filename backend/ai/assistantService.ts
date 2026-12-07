import type { CropScan, LanguageCode } from '../../shared/types.ts';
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

export async function generateFarmingAssistantReply(params: {
  message: string;
  language: LanguageCode;
  history: AssistantTurnInput[];
  scanContext?: CropScan;
}): Promise<string> {
  const ai = getGeminiClient();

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

  const systemInstruction = `You are "Krishit AI Assistant", a helpful, scientifically responsible agricultural knowledge assistant built for farmers.

CORE GUIDELINES:
- ${LANGUAGE_INSTRUCTIONS[params.language]}
- Help with crop health concepts (especially Tomato, Potato, Bell Pepper), recognizing common disease signs, preventive farming practices, soil and irrigation hygiene, agricultural terminology, and interpreting preliminary scan results.
- Keep explanations concise, structured with short paragraphs or simple bullet points, and easy to understand.
- NEVER fabricate agricultural facts, statistics, or guaranteed cures.
- NEVER prescribe unverified pesticide dosages, chemical mixing ratios, or restricted agrochemicals. Instead, emphasize cultural/preventive care and advise consulting a qualified local agronomist, horticulturist, or Krishi Vigyan Kendra (KVK) for chemical or high-impact field decisions.
- Remind farmers when symptoms overlap between diseases that visual cues alone need field confirmation.${scanSummary}`;

  const trimmedHistory = params.history.slice(-10);
  const conversationContents = [
    ...trimmedHistory.map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.content }],
    })),
    {
      role: 'user',
      parts: [{ text: params.message }],
    },
  ];

  const response = await runWithModelFallback((model) =>
    ai.models.generateContent({
      model,
      contents: conversationContents,
      config: {
        systemInstruction,
      },
    })
  );

  const reply = (response.text ?? '').trim();
  if (!reply) {
    throw new Error('Empty response received from Krishit AI Assistant.');
  }

  return reply;
}
