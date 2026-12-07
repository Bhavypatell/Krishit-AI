import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  detectImageMimeFromBuffer,
  resolveConfinedUploadPath,
  sanitizeText,
  validateBase64Image,
} from '../backend/middleware/security.ts';
import { LocalJsonRepository } from '../backend/database/repository.ts';

test('detectImageMimeFromBuffer identifies JPEG, PNG, and WEBP magic bytes and rejects non-images', () => {
  const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 1, 2, 3, 4, 5, 6, 7]);
  const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
  const webpBuf = Buffer.from('RIFF1234WEBPdata', 'ascii');
  const htmlBuf = Buffer.from('<html><script>alert(1)</script></html>', 'utf-8');

  assert.equal(detectImageMimeFromBuffer(jpegBuf), 'image/jpeg');
  assert.equal(detectImageMimeFromBuffer(pngBuf), 'image/png');
  assert.equal(detectImageMimeFromBuffer(webpBuf), 'image/webp');
  assert.equal(detectImageMimeFromBuffer(htmlBuf), null);
});

test('validateBase64Image rejects forged MIME headers on non-image payloads', () => {
  const fakePayload = `data:image/jpeg;base64,${Buffer.from('not-an-image-at-all').toString('base64')}`;
  const result = validateBase64Image(fakePayload, 'image/jpeg');
  assert.equal(result.valid, false);
});

test('resolveConfinedUploadPath blocks directory traversal attempts', () => {
  const baseDir = '/tmp/krishit-uploads';
  assert.equal(resolveConfinedUploadPath(baseDir, '../secret.jpg'), null);
  assert.equal(resolveConfinedUploadPath(baseDir, '../../etc/passwd'), null);
  assert.equal(resolveConfinedUploadPath(baseDir, 'leaf_123.svg'), null);

  const safe = resolveConfinedUploadPath(baseDir, 'leaf_12345_abcd.jpg');
  assert.equal(safe, path.resolve(baseDir, 'leaf_12345_abcd.jpg'));
});

test('sanitizeText strips control characters and enforces max length', () => {
  const cleaned = sanitizeText('  Tomato\u0000\u0007 leaf  ', 10);
  assert.equal(cleaned, 'Tomato lea');
});

test('LocalJsonRepository persists created scans and deletes them cleanly across reloads', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'krishit-test-'));
  try {
    const repo1 = new LocalJsonRepository(tmpDir);
    const initialCount = repo1.getScans().length;
    assert.ok(initialCount >= 4);

    const created = repo1.createScan({
      user_id: 'usr_test',
      crop_id: 'tomato',
      crop_type: 'Tomato',
      image_url: '/api/uploads/test.jpg',
      storage_reference: 'local-upload://test.jpg',
      visual_observations: ['Visible brown margin spots'],
      possible_condition: 'Needs verification',
      confidence_level: 'Low',
      screening_status: 'Needs further verification',
      possible_symptoms: ['Brown specks'],
      recommended_next_steps: ['Consult local KVK'],
      image_quality: 'Fair',
      limitations: ['Test scan'],
      is_valid_plant_leaf: true,
      screening_engine: 'gemini-vision-preliminary',
      is_demo: false,
    });

    // Re-open repository from disk to prove persistence across reloads
    const repo2 = new LocalJsonRepository(tmpDir);
    const fetched = repo2.getScanById(created.id);
    assert.ok(fetched);
    assert.equal(fetched.crop_id, 'tomato');
    assert.equal(repo2.getScans().length, initialCount + 1);

    const deleted = repo2.deleteScan(created.id);
    assert.equal(deleted, true);
    assert.equal(repo2.getScanById(created.id), undefined);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
