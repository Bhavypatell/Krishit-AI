import { validateClientImageFileMeta } from './analytics.ts';

export interface ProcessedImagePayload {
  dataUrl: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  originalSizeBytes: number;
  compressedSizeBytes: number;
  width: number;
  height: number;
  fileName: string;
}

function estimateBase64Bytes(dataUrl: string): number {
  const base64 = dataUrl.split(',')[1] ?? '';
  return Math.ceil((base64.length * 3) / 4);
}

export async function processAndCompressLeafImage(
  file: File,
  maxDimension = 1280
): Promise<ProcessedImagePayload> {
  const check = validateClientImageFileMeta({
    type: file.type,
    size: file.size,
    name: file.name,
  });
  if (!check.valid) {
    throw new Error(check.error);
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Unable to decode the selected image file.'));
    image.src = rawDataUrl;
  });

  let targetWidth = img.naturalWidth;
  let targetHeight = img.naturalHeight;

  if (targetWidth > maxDimension || targetHeight > maxDimension) {
    const ratio = Math.min(maxDimension / targetWidth, maxDimension / targetHeight);
    targetWidth = Math.max(1, Math.round(targetWidth * ratio));
    targetHeight = Math.max(1, Math.round(targetHeight * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing canvas is unavailable in this browser.');
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const outputMime: 'image/jpeg' | 'image/png' | 'image/webp' =
    file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
  const compressedDataUrl = canvas.toDataURL(outputMime, 0.86);

  return {
    dataUrl: compressedDataUrl,
    mimeType: outputMime,
    originalSizeBytes: file.size,
    compressedSizeBytes: estimateBase64Bytes(compressedDataUrl),
    width: targetWidth,
    height: targetHeight,
    fileName: file.name,
  };
}

export async function loadImageUrlAsPayload(
  url: string,
  fileName: string
): Promise<ProcessedImagePayload> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Could not load the sample leaf specimen.');
  }
  const blob = await res.blob();
  const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' });
  return processAndCompressLeafImage(file);
}
