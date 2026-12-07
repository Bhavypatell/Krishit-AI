import { GoogleGenAI } from '@google/genai';

const DEFAULT_FALLBACK_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
] as const;

export const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || DEFAULT_FALLBACK_CHAIN[0];

export const GEMINI_MODEL_CHAIN: readonly string[] = Array.from(
  new Set([GEMINI_MODEL, ...DEFAULT_FALLBACK_CHAIN])
);

const MODEL_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes cooldown for quota-exhausted / overloaded / timed-out models
const DEFAULT_ATTEMPT_TIMEOUT_MS = 18_000;
const modelCooldownUntil = new Map<string, number>();

export function resetModelCooldowns(): void {
  modelCooldownUntil.clear();
}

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

function isAuthError(err: unknown): boolean {
  const status = getHttpStatus(err);
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  return (
    status === 401 ||
    status === 403 ||
    raw.includes('API_KEY_INVALID') ||
    raw.includes('PERMISSION_DENIED') ||
    lower.includes('api key not valid') ||
    lower.includes('invalid api key')
  );
}

function isTransientNetworkError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes('fetch failed') ||
    msg.includes('network') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout') ||
    msg.includes('enotfound') ||
    msg.includes('gemini_timeout')
  );
}

function isModelFailoverError(err: unknown): boolean {
  if (isAuthError(err)) return false;
  const status = getHttpStatus(err);
  const raw = err instanceof Error ? err.message : String(err);
  return (
    status === 429 ||
    status === 503 ||
    status === 500 ||
    status === 504 ||
    status === 404 ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('NOT_FOUND') ||
    raw.includes('GEMINI_TIMEOUT') ||
    isTransientNetworkError(err)
  );
}

async function withTimeout<T>(operation: () => Promise<T>, timeoutMs: number): Promise<T> {
  if (timeoutMs <= 0) {
    return operation();
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      operation(),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          const timeoutErr = new Error('GEMINI_TIMEOUT: Request timed out while waiting for model response.') as Error & {
            status?: number;
          };
          timeoutErr.status = 504;
          reject(timeoutErr);
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  }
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
      if (isAuthError(err)) {
        throw err;
      }
      const status = getHttpStatus(err);
      const retryable = status === 500;
      if (!retryable || attempt === maxRetries) {
        throw err;
      }
      const jitter = Math.floor(Math.random() * 120);
      const delayMs = 350 * Math.pow(2, attempt) + jitter;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

/**
 * Routes Gemini requests across active supported models with an 18s per-model timeout
 * and 5-minute cooldown on quota-exhausted (429), overloaded (503), or timed-out models
 * so user messages resolve swiftly on a healthy model without hanging.
 */
export async function runWithModelFallback<T>(
  operation: (model: string) => Promise<T>,
  models: readonly string[] = GEMINI_MODEL_CHAIN,
  timeoutMs = DEFAULT_ATTEMPT_TIMEOUT_MS
): Promise<T> {
  const now = Date.now();
  const activeModels = models.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  const cooledModels = models.filter((m) => (modelCooldownUntil.get(m) ?? 0) > now);
  const orderedCandidates = [...activeModels, ...cooledModels];

  let lastError: unknown;

  for (const model of orderedCandidates) {
    try {
      const result = await withExponentialBackoff(
        () => withTimeout(() => operation(model), timeoutMs),
        1
      );
      modelCooldownUntil.delete(model);
      return result;
    } catch (err) {
      lastError = err;
      if (isAuthError(err)) {
        throw err;
      }
      if (!isModelFailoverError(err)) {
        throw err;
      }
      const status = getHttpStatus(err);
      const raw = err instanceof Error ? err.message : String(err);
      if (
        status === 429 ||
        status === 503 ||
        status === 504 ||
        status === 404 ||
        raw.includes('RESOURCE_EXHAUSTED') ||
        raw.includes('UNAVAILABLE') ||
        raw.includes('GEMINI_TIMEOUT')
      ) {
        modelCooldownUntil.set(model, Date.now() + MODEL_COOLDOWN_MS);
      }
    }
  }

  throw lastError ?? new Error('GEMINI_UPSTREAM_ERROR');
}
