import { GoogleGenAI } from '@google/genai';

export const GEMINI_MODEL = 'gemini-4-hydrogen';
export const GEMINI_FALLBACK_MODEL = 'gemini-3.1-flash-lite';

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key.length > 0 && key !== 'MY_GEMINI_API_KEY');
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_NOT_CONFIGURED');
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getHttpStatus(err: unknown): number {
  if (typeof err === 'object' && err !== null && 'status' in err) {
    return Number((err as { status?: unknown }).status) || 0;
  }
  return 0;
}

export async function withExponentialBackoff<T>(
  operation: () => Promise<T>,
  maxRetries = 1
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      const status = getHttpStatus(err);
      const retryable = status === 429 || status === 503 || status === 500;
      if (!retryable || attempt === maxRetries) {
        throw err;
      }
      const delayMs = 450 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

export async function runWithModelFallback<T>(
  operation: (model: string) => Promise<T>
): Promise<T> {
  try {
    return await withExponentialBackoff(() => operation(GEMINI_MODEL), 1);
  } catch (primaryErr) {
    const status = getHttpStatus(primaryErr);
    if (status === 503 || status === 429 || status === 500) {
      return await withExponentialBackoff(() => operation(GEMINI_FALLBACK_MODEL), 1);
    }
    throw primaryErr;
  }
}
