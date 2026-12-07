import path from 'node:path';
import type { Request, Response, NextFunction } from 'express';
import type { LanguageCode, ScanSupportedCropId } from '../../shared/types.ts';

export const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const VALID_CROP_IDS = new Set<ScanSupportedCropId>(['tomato', 'potato', 'bell_pepper']);
export const VALID_LANGUAGES = new Set<LanguageCode>(['en', 'gu', 'hi']);

export function sanitizeText(value: unknown, maxLength = 1500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function detectImageMimeFromBuffer(buffer: Buffer): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }

  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }

  return null;
}

export function validateBase64Image(
  base64Input: string,
  declaredMime?: string
): { valid: true; buffer: Buffer; mimeType: 'image/jpeg' | 'image/png' | 'image/webp'; extension: string } | { valid: false; error: string } {
  if (typeof base64Input !== 'string' || base64Input.trim().length === 0) {
    return { valid: false, error: 'Image data is required.' };
  }

  let rawBase64 = base64Input.trim();
  const dataUrlMatch = rawBase64.match(/^data:([a-zA-Z0-9/+.-]+);base64,(.+)$/);
  let mimeHint = declaredMime?.toLowerCase().trim();

  if (dataUrlMatch) {
    mimeHint = dataUrlMatch[1].toLowerCase();
    rawBase64 = dataUrlMatch[2];
  }

  if (mimeHint && !ALLOWED_IMAGE_MIMES.has(mimeHint)) {
    return { valid: false, error: 'Unsupported image format. Please upload a JPG, PNG, or WEBP image.' };
  }

  // Quick size check before decoding
  const estimatedBytes = Math.ceil((rawBase64.length * 3) / 4);
  if (estimatedBytes > MAX_IMAGE_BYTES + 1024) {
    return { valid: false, error: 'Image exceeds the 5 MB file size limit.' };
  }

  let buffer: Buffer;
  try {
    buffer = Buffer.from(rawBase64, 'base64');
  } catch {
    return { valid: false, error: 'Invalid base64 image encoding.' };
  }

  if (buffer.length === 0) {
    return { valid: false, error: 'Uploaded image file is empty.' };
  }

  if (buffer.length > MAX_IMAGE_BYTES) {
    return { valid: false, error: 'Image exceeds the 5 MB file size limit.' };
  }

  const detectedMime = detectImageMimeFromBuffer(buffer);
  if (!detectedMime) {
    return {
      valid: false,
      error: 'The uploaded file does not appear to be a valid JPG, PNG, or WEBP image.',
    };
  }

  const extension = detectedMime === 'image/png' ? 'png' : detectedMime === 'image/webp' ? 'webp' : 'jpg';
  return { valid: true, buffer, mimeType: detectedMime, extension };
}

export function resolveConfinedUploadPath(baseDir: string, filename: string): string | null {
  if (!/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(filename)) {
    return null;
  }
  const normalizedBase = path.resolve(baseDir);
  const resolved = path.resolve(normalizedBase, filename);
  if (!resolved.startsWith(normalizedBase + path.sep)) {
    return null;
  }
  return resolved;
}

interface RateBucket {
  timestamps: number[];
}

export function createRateLimiter(options: { windowMs: number; maxRequests: number }) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const cutoff = now - options.windowMs;

    const bucket = buckets.get(key) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

    if (bucket.timestamps.length >= options.maxRequests) {
      res.status(429).json({
        error: 'Too many requests. Please wait a moment before trying again.',
      });
      return;
    }

    bucket.timestamps.push(now);
    buckets.set(key, bucket);
    next();
  };
}
