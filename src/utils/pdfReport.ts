import { jsPDF } from 'jspdf';
import type { CropScan } from '../../shared/types.ts';
import { formatReadableDate } from './analytics.ts';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(new Error('Failed to load image'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadScanPdfReport(scan: CropScan): Promise<void> {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  // Header band
  doc.setFillColor(27, 67, 50);
  doc.rect(0, 0, pageWidth, 74, 'F');
  doc.setTextColor(250, 248, 244);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('KRISHIT AI', margin, 34);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Preliminary Crop Leaf Screening Report  |  Smart Farming. Healthier Crops. Better Tomorrow.', margin, 52);

  y = 98;
  doc.setTextColor(24, 34, 29);

  // Metadata strip
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Scan ID: ${scan.id}`, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(82, 92, 86);
  doc.text(`Date: ${formatReadableDate(scan.created_at)}   |   Crop: ${scan.crop_type}   |   Record: ${scan.is_demo ? 'Demo Reference' : 'Live Gemini Screening'}`, margin, y + 16);

  y += 32;
  doc.setDrawColor(218, 212, 200);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  // Image + Summary Row
  const imageDataUrl = await loadImageAsDataUrl(scan.image_url);
  const summaryStartX = imageDataUrl ? margin + 178 : margin;
  const summaryWidth = imageDataUrl ? contentWidth - 178 : contentWidth;
  const blockStartY = y;

  if (imageDataUrl) {
    try {
      const format = imageDataUrl.startsWith('data:image/png') ? 'PNG' : 'JPEG';
      doc.addImage(imageDataUrl, format, margin, blockStartY, 160, 120);
    } catch {
      // Skip embedded image if jsPDF rejects an unsupported image subtype
    }
  }

  doc.setTextColor(27, 67, 50);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('SCREENING STATUS', summaryStartX, y + 10);

  doc.setTextColor(24, 34, 29);
  doc.setFontSize(13);
  doc.text(scan.screening_status, summaryStartX, y + 28);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(82, 92, 86);
  doc.text('Possible Condition:', summaryStartX, y + 50);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(24, 34, 29);
  const condLines = doc.splitTextToSize(scan.possible_condition, summaryWidth);
  doc.text(condLines, summaryStartX, y + 64);

  const metaY = y + 64 + condLines.length * 13 + 8;
  doc.setFontSize(10);
  doc.setTextColor(82, 92, 86);
  doc.text(`Confidence Category: ${scan.confidence_level}`, summaryStartX, metaY);
  doc.text(`Image Suitability: ${scan.image_quality}`, summaryStartX, metaY + 15);

  y = Math.max(blockStartY + (imageDataUrl ? 136 : 110), metaY + 34);

  const renderSection = (title: string, items: string[]) => {
    if (!items || items.length === 0) return;
    ensureSpace(44);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(27, 67, 50);
    doc.text(title, margin, y);
    y += 16;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(35, 45, 40);

    for (const item of items) {
      const wrapped = doc.splitTextToSize(`•  ${item}`, contentWidth);
      ensureSpace(wrapped.length * 14 + 6);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 14 + 4;
    }
    y += 10;
  };

  renderSection('AI Visual Observations', scan.visual_observations);
  renderSection('Notable Symptom Patterns', scan.possible_symptoms);
  renderSection('Recommended Next Steps', scan.recommended_next_steps);
  renderSection('Screening Limitations & Scientific Notice', [
    ...scan.limitations,
    'This output is a preliminary visual screening, not a scientifically calibrated classifier or laboratory diagnosis. Consult a qualified agricultural specialist or Krishi Vigyan Kendra (KVK) before applying crop protection inputs.',
  ]);

  doc.save(`KrishitAI-Report-${scan.id}.pdf`);
}
