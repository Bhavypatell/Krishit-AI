import { Type } from '@google/genai';
import type {
  ConfidenceLevel,
  ImageQuality,
  LanguageCode,
  ScreeningResult,
  ScreeningStatus,
} from '../../shared/types.ts';
import { runWithModelFallback, getGeminiClient } from './geminiClient.ts';

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  gu: 'Gujarati (ગુજરાતી — use natural, proper Gujarati script, never transliterated English)',
  hi: 'Hindi (हिन्दी — use natural, proper Devanagari Hindi script, never transliterated English)',
};

const VALID_STATUSES = new Set<ScreeningStatus>([
  'No obvious issue detected',
  'Possible disease indicators',
  'Needs further verification',
  'Unable to determine',
]);

const VALID_CONFIDENCE = new Set<ConfidenceLevel>([
  'Low',
  'Moderate',
  'High',
  'Insufficient Evidence',
]);

const VALID_QUALITY = new Set<ImageQuality>(['Good', 'Fair', 'Poor', 'Not a Plant Leaf']);

export async function analyzeCropLeafImage(params: {
  imageBuffer: Buffer;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  cropName: string;
  language: LanguageCode;
}): Promise<ScreeningResult> {
  const ai = getGeminiClient();
  const base64Data = params.imageBuffer.toString('base64');

  const systemInstruction = `You are a careful agricultural visual-screening assistant inside Krishit AI.
Your job is to inspect an uploaded photograph for a farmer growing ${params.cropName} and provide a preliminary, scientifically honest visual screening report.

STRICT SCIENTIFIC RULES:
1. You are NOT a scientifically validated disease classifier and MUST NOT present your output as a laboratory diagnosis or calibrated probability.
2. First check whether the image actually shows a plant leaf or crop foliage. If it does NOT show a plant leaf (for example, a person, vehicle, indoor object, text screenshot, animal, or blank surface), set is_valid_plant_leaf to false, image_quality to "Not a Plant Leaf", screening_status to "Unable to determine", confidence_level to "Insufficient Evidence", possible_condition to a polite message explaining that the image does not appear to be a plant leaf, and list clear steps to photograph a leaf properly.
3. NEVER invent symptoms that are not genuinely visible in the image. Describe strictly what is visible (color, spots, edges, mottling, fuzz, lighting/focus limitations).
4. Separate visible observations from possible causes. If visual evidence is blurry, dark, distant, or ambiguous between multiple conditions (e.g., bacterial spot vs fungal leaf spot vs nutrient stress), explicitly say so and choose "Needs further verification" or "Unable to determine".
5. NEVER prescribe specific pesticide dosages or unverified chemical sprays. Recommend practical preventive monitoring and verification by a qualified local agronomist or Krishi Vigyan Kendra (KVK).
6. Keep the enum fields ("confidence_level", "screening_status", "image_quality") strictly in the exact English enum values defined in the schema so the UI can classify them accurately.
7. Write all descriptive prose fields ("possible_condition", "visual_observations", "possible_symptoms", "recommended_next_steps", "limitations", "differential_notes") in ${LANGUAGE_NAMES[params.language]}.`;

  const response = await runWithModelFallback((model) =>
    ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: params.mimeType,
              data: base64Data,
            },
          },
          {
            text: `Perform a preliminary visual crop health screening for the selected crop: ${params.cropName}.
Assess:
- Whether the image clearly depicts a plant leaf suitable for screening.
- Visible leaf condition, discoloration, spots/lesions, concentric rings, water-soaked margins, or unusual patterns.
- Whether indicators align with common ${params.cropName} conditions (or healthy baseline) while communicating any uncertainty or overlap.
- Practical non-chemical next steps and verification advice.
Return strictly valid JSON conforming to the schema.`,
          },
        ],
      },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            crop: { type: Type.STRING, description: 'Selected crop name.' },
            is_valid_plant_leaf: {
              type: Type.BOOLEAN,
              description: 'True only if the image actually shows plant foliage or a crop leaf.',
            },
            visual_observations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Strictly visible findings from the photograph without inventing unseen symptoms.',
            },
            possible_condition: {
              type: Type.STRING,
              description: 'Preliminary visual impression or polite rejection message if not a leaf.',
            },
            confidence_level: {
              type: Type.STRING,
              enum: ['Low', 'Moderate', 'High', 'Insufficient Evidence'],
              description: 'Qualitative screening confidence category, never a calibrated probability.',
            },
            screening_status: {
              type: Type.STRING,
              enum: [
                'No obvious issue detected',
                'Possible disease indicators',
                'Needs further verification',
                'Unable to determine',
              ],
            },
            possible_symptoms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of notable symptom patterns observed (empty if healthy or non-leaf).',
            },
            recommended_next_steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Safe preventive practices, photography guidance, and expert verification steps.',
            },
            image_quality: {
              type: Type.STRING,
              enum: ['Good', 'Fair', 'Poor', 'Not a Plant Leaf'],
            },
            limitations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Explicit limitations of single-image preliminary AI screening and image conditions.',
            },
            differential_notes: {
              type: Type.STRING,
              description: 'Brief note if multiple conditions look visually similar or need field confirmation.',
            },
          },
          required: [
            'crop',
            'is_valid_plant_leaf',
            'visual_observations',
            'possible_condition',
            'confidence_level',
            'screening_status',
            'possible_symptoms',
            'recommended_next_steps',
            'image_quality',
            'limitations',
          ],
        },
      },
    })
  );

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('Gemini returned an empty response during image screening.');
  }

  let parsed: Partial<ScreeningResult>;
  try {
    parsed = JSON.parse(rawText) as Partial<ScreeningResult>;
  } catch {
    throw new Error('Gemini returned malformed JSON during image screening.');
  }

  const isLeaf = Boolean(parsed.is_valid_plant_leaf);
  const screeningStatus: ScreeningStatus = !isLeaf
    ? 'Unable to determine'
    : VALID_STATUSES.has(parsed.screening_status as ScreeningStatus)
      ? (parsed.screening_status as ScreeningStatus)
      : 'Needs further verification';

  const confidenceLevel: ConfidenceLevel = !isLeaf
    ? 'Insufficient Evidence'
    : VALID_CONFIDENCE.has(parsed.confidence_level as ConfidenceLevel)
      ? (parsed.confidence_level as ConfidenceLevel)
      : 'Low';

  const imageQuality: ImageQuality = !isLeaf
    ? 'Not a Plant Leaf'
    : VALID_QUALITY.has(parsed.image_quality as ImageQuality)
      ? (parsed.image_quality as ImageQuality)
      : 'Fair';

  const limitations = Array.isArray(parsed.limitations)
    ? parsed.limitations.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];

  if (limitations.length === 0) {
    limitations.push(
      'Preliminary AI visual screening cannot substitute for confirmed diagnosis by a qualified agricultural specialist or plant pathology laboratory.'
    );
  }

  return {
    crop: params.cropName,
    is_valid_plant_leaf: isLeaf,
    visual_observations: Array.isArray(parsed.visual_observations)
      ? parsed.visual_observations.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      : ['Unable to extract clear visual leaf features from this image.'],
    possible_condition:
      typeof parsed.possible_condition === 'string' && parsed.possible_condition.trim().length > 0
        ? parsed.possible_condition.trim()
        : isLeaf
          ? 'Unable to determine — needs further verification'
          : 'The uploaded image does not appear to show a plant leaf.',
    confidence_level: confidenceLevel,
    screening_status: screeningStatus,
    possible_symptoms: Array.isArray(parsed.possible_symptoms)
      ? parsed.possible_symptoms.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      : [],
    recommended_next_steps: Array.isArray(parsed.recommended_next_steps) && parsed.recommended_next_steps.length > 0
      ? parsed.recommended_next_steps.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      : [
          'Capture a well-lit close-up photo of a single leaf against a plain background.',
          'Consult a local agricultural extension officer or Krishi Vigyan Kendra (KVK) for confirmation.',
        ],
    image_quality: imageQuality,
    limitations,
    differential_notes:
      typeof parsed.differential_notes === 'string' && parsed.differential_notes.trim().length > 0
        ? parsed.differential_notes.trim()
        : undefined,
  };
}
