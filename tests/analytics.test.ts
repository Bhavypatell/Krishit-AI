import test from 'node:test';
import assert from 'node:assert/strict';
import type { CropScan } from '../shared/types.ts';
import {
  computeDashboardMetrics,
  serializeScansToCsv,
  validateClientImageFileMeta,
} from '../src/utils/analytics.ts';

const SAMPLE_SCANS: CropScan[] = [
  {
    id: 'SCN-1',
    user_id: 'u1',
    crop_id: 'tomato',
    crop_type: 'Tomato',
    image_url: '/api/uploads/1.jpg',
    storage_reference: 'local-upload://1.jpg',
    visual_observations: ['Dark concentric spots on lower leaf'],
    possible_condition: 'Possible Early Blight',
    confidence_level: 'Moderate',
    screening_status: 'Possible disease indicators',
    possible_symptoms: ['Concentric rings'],
    recommended_next_steps: ['Consult KVK agronomist'],
    image_quality: 'Good',
    limitations: ['Preliminary only'],
    is_valid_plant_leaf: true,
    screening_engine: 'gemini-vision-preliminary',
    is_demo: false,
    created_at: '2026-11-10T10:00:00.000Z',
  },
  {
    id: 'SCN-2',
    user_id: 'u1',
    crop_id: 'potato',
    crop_type: 'Potato',
    image_url: '/api/uploads/2.jpg',
    storage_reference: 'demo-asset://2.jpg',
    visual_observations: ['Uniform green foliage'],
    possible_condition: 'No obvious disease observed',
    confidence_level: 'Moderate',
    screening_status: 'No obvious issue detected',
    possible_symptoms: [],
    recommended_next_steps: ['Continue weekly scouting'],
    image_quality: 'Good',
    limitations: ['Demo record'],
    is_valid_plant_leaf: true,
    screening_engine: 'demo-reference',
    is_demo: true,
    created_at: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'SCN-3',
    user_id: 'u1',
    crop_id: 'bell_pepper',
    crop_type: 'Bell Pepper',
    image_url: '/api/uploads/3.jpg',
    storage_reference: 'local-upload://3.jpg',
    visual_observations: ['Blurry distant frame'],
    possible_condition: 'Unable to determine',
    confidence_level: 'Insufficient Evidence',
    screening_status: 'Unable to determine',
    possible_symptoms: [],
    recommended_next_steps: ['Retake close-up in daylight'],
    image_quality: 'Poor',
    limitations: ['Insufficient clarity'],
    is_valid_plant_leaf: true,
    screening_engine: 'gemini-vision-preliminary',
    is_demo: false,
    created_at: '2026-10-05T10:00:00.000Z',
  },
];

test('computeDashboardMetrics aggregates totals, statuses, crops, and monthly trends accurately', () => {
  const metrics = computeDashboardMetrics(SAMPLE_SCANS);
  assert.equal(metrics.totalScans, 3);
  assert.equal(metrics.healthyCount, 1);
  assert.equal(metrics.possibleDiseaseCount, 1);
  assert.equal(metrics.verificationOrUnclearCount, 1);
  assert.equal(metrics.demoCount, 1);
  assert.equal(metrics.liveCount, 2);

  const tomato = metrics.cropDistribution.find((c) => c.cropId === 'tomato');
  assert.equal(tomato?.total, 1);
  assert.equal(tomato?.flagged, 1);

  assert.equal(metrics.monthlyTrends.length, 2);
  assert.equal(metrics.monthlyTrends[0].monthKey, '2026-10');
  assert.equal(metrics.monthlyTrends[1].monthKey, '2026-11');
  assert.equal(metrics.monthlyTrends[1].total, 2);
});

test('validateClientImageFileMeta enforces allowed MIME types and 5MB size limit', () => {
  assert.equal(
    validateClientImageFileMeta({ type: 'image/jpeg', size: 1024 * 500 }).valid,
    true
  );
  assert.equal(
    validateClientImageFileMeta({ type: 'image/webp', size: 1024 * 200 }).valid,
    true
  );

  const pdfCheck = validateClientImageFileMeta({ type: 'application/pdf', size: 1024 });
  assert.equal(pdfCheck.valid, false);

  const hugeCheck = validateClientImageFileMeta({ type: 'image/png', size: 6 * 1024 * 1024 });
  assert.equal(hugeCheck.valid, false);

  const emptyCheck = validateClientImageFileMeta({ type: 'image/jpeg', size: 0 });
  assert.equal(emptyCheck.valid, false);
});

test('serializeScansToCsv escapes commas and quotes properly', () => {
  const csv = serializeScansToCsv([
    {
      ...SAMPLE_SCANS[0],
      possible_condition: 'Early Blight, "target" spots',
    },
  ]);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^Scan ID,Date \(ISO\),Crop/);
  assert.match(lines[1], /"Early Blight, ""target"" spots"/);
});
