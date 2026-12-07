import type { CropId, CropScan, ScreeningStatus } from '../../shared/types.ts';

export interface DashboardMetrics {
  totalScans: number;
  healthyCount: number;
  possibleDiseaseCount: number;
  verificationOrUnclearCount: number;
  demoCount: number;
  liveCount: number;
  statusDistribution: Array<{
    status: ScreeningStatus;
    count: number;
  }>;
  cropDistribution: Array<{
    cropId: CropId;
    cropName: string;
    total: number;
    healthy: number;
    flagged: number;
  }>;
  monthlyTrends: Array<{
    monthKey: string;
    label: string;
    total: number;
    healthy: number;
    issues: number;
  }>;
}

const KNOWN_CROPS: Array<{ id: CropId; name: string }> = [
  { id: 'tomato', name: 'Tomato' },
  { id: 'potato', name: 'Potato' },
  { id: 'bell_pepper', name: 'Bell Pepper' },
];

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function computeDashboardMetrics(scans: CropScan[]): DashboardMetrics {
  const statusMap: Record<ScreeningStatus, number> = {
    'No obvious issue detected': 0,
    'Possible disease indicators': 0,
    'Needs further verification': 0,
    'Unable to determine': 0,
  };

  const cropMap = new Map<CropId, { cropId: CropId; cropName: string; total: number; healthy: number; flagged: number }>();
  for (const crop of KNOWN_CROPS) {
    cropMap.set(crop.id, {
      cropId: crop.id,
      cropName: crop.name,
      total: 0,
      healthy: 0,
      flagged: 0,
    });
  }

  const monthMap = new Map<string, { monthKey: string; label: string; total: number; healthy: number; issues: number }>();

  let demoCount = 0;
  let liveCount = 0;

  for (const scan of scans) {
    if (scan.is_demo) demoCount += 1;
    else liveCount += 1;

    if (scan.screening_status in statusMap) {
      statusMap[scan.screening_status] += 1;
    }

    const cropEntry = cropMap.get(scan.crop_id);
    if (cropEntry) {
      cropEntry.total += 1;
      if (scan.screening_status === 'No obvious issue detected') {
        cropEntry.healthy += 1;
      } else {
        cropEntry.flagged += 1;
      }
    }

    const dt = new Date(scan.created_at);
    if (!Number.isNaN(dt.getTime())) {
      const monthKey = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
      const label = `${MONTH_LABELS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
      const bucket = monthMap.get(monthKey) ?? {
        monthKey,
        label,
        total: 0,
        healthy: 0,
        issues: 0,
      };
      bucket.total += 1;
      if (scan.screening_status === 'No obvious issue detected') {
        bucket.healthy += 1;
      } else {
        bucket.issues += 1;
      }
      monthMap.set(monthKey, bucket);
    }
  }

  return {
    totalScans: scans.length,
    healthyCount: statusMap['No obvious issue detected'],
    possibleDiseaseCount: statusMap['Possible disease indicators'],
    verificationOrUnclearCount:
      statusMap['Needs further verification'] + statusMap['Unable to determine'],
    demoCount,
    liveCount,
    statusDistribution: [
      { status: 'No obvious issue detected', count: statusMap['No obvious issue detected'] },
      { status: 'Possible disease indicators', count: statusMap['Possible disease indicators'] },
      { status: 'Needs further verification', count: statusMap['Needs further verification'] },
      { status: 'Unable to determine', count: statusMap['Unable to determine'] },
    ],
    cropDistribution: Array.from(cropMap.values()),
    monthlyTrends: Array.from(monthMap.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey)),
  };
}

export function validateClientImageFileMeta(file: {
  type: string;
  size: number;
  name?: string;
}): { valid: true } | { valid: false; error: string } {
  const allowed = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
  const maxBytes = 5 * 1024 * 1024;

  if (!allowed.has(file.type.toLowerCase())) {
    return {
      valid: false,
      error: 'Unsupported format. Please select a JPG, JPEG, PNG, or WEBP image.',
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'Selected image file is empty.' };
  }

  if (file.size > maxBytes) {
    return {
      valid: false,
      error: 'Image file exceeds the 5 MB size limit. Please choose a smaller photograph.',
    };
  }

  return { valid: true };
}

function escapeCsvCell(value: string): string {
  const cleaned = value.replace(/\r?\n/g, ' ').trim();
  if (/[",]/.test(cleaned)) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

export function serializeScansToCsv(scans: CropScan[]): string {
  const headers = [
    'Scan ID',
    'Date (ISO)',
    'Crop',
    'Screening Status',
    'Possible Condition',
    'Confidence Category',
    'Image Quality',
    'Record Type',
    'Visual Observations',
    'Recommended Next Steps',
  ];

  const rows = scans.map((scan) => [
    scan.id,
    scan.created_at,
    scan.crop_type,
    scan.screening_status,
    scan.possible_condition,
    scan.confidence_level,
    scan.image_quality,
    scan.is_demo ? 'Demo Reference' : 'Live Gemini Screening',
    scan.visual_observations.join(' | '),
    scan.recommended_next_steps.join(' | '),
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
}

export function formatReadableDate(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dt);
}
