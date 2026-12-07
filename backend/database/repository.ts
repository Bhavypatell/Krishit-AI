import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  Advisory,
  CropInfo,
  CropScan,
  DiseaseClass,
  LanguageCode,
  ModelVersion,
  ReportSummary,
  ScanFeedback,
  ScanSupportedCropId,
  ScreeningStatus,
  UserProfile,
} from '../../shared/types.ts';
import {
  DEFAULT_DEMO_USER,
  SEED_ADVISORIES,
  SEED_CROPS,
  SEED_DEMO_SCANS,
  SEED_DISEASES,
  SEED_MODEL_VERSIONS,
} from './seedData.ts';

const SCAN_SUPPORTED_CROPS: Array<{ id: ScanSupportedCropId; name: string }> = [
  { id: 'tomato', name: 'Tomato' },
  { id: 'potato', name: 'Potato' },
  { id: 'bell_pepper', name: 'Bell Pepper' },
];

export interface DatabaseSchema {
  users: UserProfile[];
  scans: CropScan[];
  feedback: ScanFeedback[];
}

export interface DatabaseRepository {
  readonly storageMode: string;
  readonly uploadsDir: string;
  getUsers(): UserProfile[];
  getScans(filters?: { crop?: string; status?: string; search?: string }): CropScan[];
  getScanById(id: string): CropScan | undefined;
  createScan(scan: Omit<CropScan, 'id' | 'created_at'>): CropScan;
  deleteScan(id: string): boolean;
  saveUploadedImage(buffer: Buffer, extension: string): { imageUrl: string; storageReference: string };
  getCrops(filters?: { category?: string; search?: string }): CropInfo[];
  getCropById(id: string): CropInfo | undefined;
  getDiseases(filters?: { crop?: string; category?: string; search?: string }): DiseaseClass[];
  getDiseaseById(id: string): DiseaseClass | undefined;
  getAdvisoriesByDisease(diseaseId: string, language?: LanguageCode): Advisory[];
  addFeedback(input: { scan_id: string; helpful: boolean; user_feedback: string }): ScanFeedback;
  getFeedbackByScan(scanId: string): ScanFeedback[];
  getModelVersions(): ModelVersion[];
  getReportSummary(): ReportSummary;
  resetDemoData(): CropScan[];
}

export class LocalJsonRepository implements DatabaseRepository {
  public readonly storageMode = 'Local Development Persistence (JSON + Disk Uploads)';
  public readonly dataDir: string;
  public readonly dbFile: string;
  public readonly uploadsDir: string;

  constructor(baseDir = path.resolve(process.cwd(), '.krishit-data')) {
    this.dataDir = baseDir;
    this.dbFile = path.join(this.dataDir, 'db.json');
    this.uploadsDir = path.join(this.dataDir, 'uploads');
    this.ensureStorage();
  }

  private ensureStorage(): void {
    fs.mkdirSync(this.dataDir, { recursive: true });
    fs.mkdirSync(this.uploadsDir, { recursive: true });
    if (!fs.existsSync(this.dbFile)) {
      const initial: DatabaseSchema = {
        users: [DEFAULT_DEMO_USER],
        scans: [...SEED_DEMO_SCANS],
        feedback: [],
      };
      this.writeDb(initial);
    }
  }

  private readDb(): DatabaseSchema {
    try {
      const raw = fs.readFileSync(this.dbFile, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
      return {
        users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : [DEFAULT_DEMO_USER],
        scans: Array.isArray(parsed.scans) ? parsed.scans : [...SEED_DEMO_SCANS],
        feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
      };
    } catch {
      const fallback: DatabaseSchema = {
        users: [DEFAULT_DEMO_USER],
        scans: [...SEED_DEMO_SCANS],
        feedback: [],
      };
      this.writeDb(fallback);
      return fallback;
    }
  }

  private writeDb(data: DatabaseSchema): void {
    const tmpFile = `${this.dbFile}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tmpFile, this.dbFile);
  }

  getUsers(): UserProfile[] {
    return this.readDb().users;
  }

  getScans(filters?: { crop?: string; status?: string; search?: string }): CropScan[] {
    const db = this.readDb();
    let results = [...db.scans].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    if (filters?.crop && filters.crop !== 'all') {
      const c = filters.crop.toLowerCase();
      results = results.filter(
        (s) => s.crop_id.toLowerCase() === c || s.crop_type.toLowerCase() === c
      );
    }

    if (filters?.status && filters.status !== 'all') {
      results = results.filter((s) => s.screening_status === filters.status);
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      results = results.filter(
        (s) =>
          s.id.toLowerCase().includes(q) ||
          s.crop_type.toLowerCase().includes(q) ||
          s.possible_condition.toLowerCase().includes(q) ||
          s.screening_status.toLowerCase().includes(q) ||
          s.visual_observations.some((obs) => obs.toLowerCase().includes(q))
      );
    }

    return results;
  }

  getScanById(id: string): CropScan | undefined {
    return this.readDb().scans.find((s) => s.id === id);
  }

  createScan(scanInput: Omit<CropScan, 'id' | 'created_at'>): CropScan {
    const db = this.readDb();
    const year = new Date().getFullYear();
    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const newScan: CropScan = {
      ...scanInput,
      id: `SCN-${year}-${suffix}`,
      created_at: new Date().toISOString(),
    };
    db.scans.unshift(newScan);
    this.writeDb(db);
    return newScan;
  }

  deleteScan(id: string): boolean {
    const db = this.readDb();
    const existing = db.scans.find((s) => s.id === id);
    if (!existing) return false;

    db.scans = db.scans.filter((s) => s.id !== id);
    db.feedback = db.feedback.filter((f) => f.scan_id !== id);
    this.writeDb(db);

    if (existing.storage_reference.startsWith('local-upload://')) {
      const filename = existing.storage_reference.replace('local-upload://', '');
      const filePath = path.resolve(this.uploadsDir, filename);
      if (filePath.startsWith(path.resolve(this.uploadsDir) + path.sep) && fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch {
          // Best-effort local file cleanup
        }
      }
    }

    return true;
  }

  saveUploadedImage(buffer: Buffer, extension: string): { imageUrl: string; storageReference: string } {
    const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(extension) ? extension : 'jpg';
    const filename = `leaf_${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${safeExt}`;
    const targetPath = path.join(this.uploadsDir, filename);
    fs.writeFileSync(targetPath, buffer);
    return {
      imageUrl: `/api/uploads/${filename}`,
      storageReference: `local-upload://${filename}`,
    };
  }

  getCrops(filters?: { category?: string; search?: string }): CropInfo[] {
    let results = [...SEED_CROPS];

    if (filters?.category && filters.category.toLowerCase() !== 'all') {
      const cat = filters.category.trim().toLowerCase();
      results = results.filter((c) => c.category.toLowerCase() === cat);
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      results = results.filter(
        (c) =>
          c.crop_name.toLowerCase().includes(q) ||
          c.scientific_name.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.growing_season.toLowerCase().includes(q) ||
          (c.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
          (c.localized_names?.hi.toLowerCase().includes(q) ?? false) ||
          c.common_pests.some((p) => p.toLowerCase().includes(q)) ||
          c.visible_symptoms.some((s) => s.toLowerCase().includes(q))
      );
    }

    return results;
  }

  getCropById(id: string): CropInfo | undefined {
    const target = id.trim().toLowerCase();
    return SEED_CROPS.find((c) => c.id.toLowerCase() === target);
  }

  getDiseases(filters?: { crop?: string; category?: string; search?: string }): DiseaseClass[] {
    let results = [...SEED_DISEASES];

    if (filters?.crop && filters.crop.toLowerCase() !== 'all') {
      const c = filters.crop.trim().toLowerCase();
      results = results.filter(
        (d) => d.crop_id.toLowerCase() === c || d.crop_name.toLowerCase() === c
      );
    }

    if (filters?.category && filters.category.toLowerCase() !== 'all') {
      const cat = filters.category.trim().toLowerCase();
      results = results.filter((d) => d.crop_category.toLowerCase() === cat);
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      results = results.filter(
        (d) =>
          d.disease_name.toLowerCase().includes(q) ||
          d.crop_name.toLowerCase().includes(q) ||
          d.crop_category.toLowerCase().includes(q) ||
          d.pathogen_name.toLowerCase().includes(q) ||
          d.pathogen_type.toLowerCase().includes(q) ||
          (d.localized_names?.gu.toLowerCase().includes(q) ?? false) ||
          (d.localized_names?.hi.toLowerCase().includes(q) ?? false) ||
          d.common_visible_symptoms.some((s) => s.toLowerCase().includes(q)) ||
          d.spread_conditions.some((sc) => sc.toLowerCase().includes(q)) ||
          d.preventive_practices.some((p) => p.toLowerCase().includes(q))
      );
    }

    return results;
  }

  getDiseaseById(id: string): DiseaseClass | undefined {
    const target = id.trim().toLowerCase();
    return SEED_DISEASES.find((d) => d.id.toLowerCase() === target);
  }

  getAdvisoriesByDisease(diseaseId: string, language?: LanguageCode): Advisory[] {
    const exact = SEED_ADVISORIES.filter((a) => a.disease_id === diseaseId);
    if (exact.length > 0) {
      if (language) {
        const langMatch = exact.filter((a) => a.language === language);
        if (langMatch.length > 0) return langMatch;
      }
      return exact;
    }

    const disease = SEED_DISEASES.find((d) => d.id === diseaseId);
    if (!disease) return [];

    return [
      {
        id: `adv_fallback_${disease.id}_en`,
        disease_id: disease.id,
        language: 'en',
        content: `${disease.crop_name} — ${disease.disease_name}: ${disease.common_visible_symptoms[0] ?? 'Monitor crop health regularly.'} ${disease.preventive_practices[0] ?? ''}`,
        key_points: disease.preventive_practices.slice(0, 3),
        source_reference: disease.source_reference,
        verification_status: 'Verified Agricultural Reference',
      },
    ];
  }

  addFeedback(input: { scan_id: string; helpful: boolean; user_feedback: string }): ScanFeedback {
    const db = this.readDb();
    const record: ScanFeedback = {
      id: `FB-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      scan_id: input.scan_id,
      helpful: input.helpful,
      user_feedback: input.user_feedback,
      created_at: new Date().toISOString(),
    };
    db.feedback.unshift(record);
    this.writeDb(db);
    return record;
  }

  getFeedbackByScan(scanId: string): ScanFeedback[] {
    return this.readDb().feedback.filter((f) => f.scan_id === scanId);
  }

  getModelVersions(): ModelVersion[] {
    return SEED_MODEL_VERSIONS;
  }

  getReportSummary(): ReportSummary {
    const scans = this.getScans();
    const statusCounts: Record<ScreeningStatus, number> = {
      'No obvious issue detected': 0,
      'Possible disease indicators': 0,
      'Needs further verification': 0,
      'Unable to determine': 0,
    };

    for (const scan of scans) {
      if (scan.screening_status in statusCounts) {
        statusCounts[scan.screening_status] += 1;
      }
    }

    const cropMap = new Map<
      ScanSupportedCropId,
      {
        crop_id: ScanSupportedCropId;
        crop_name: string;
        total: number;
        no_obvious_issue: number;
        possible_indicators: number;
        needs_verification: number;
        unable_to_determine: number;
      }
    >();

    for (const crop of SCAN_SUPPORTED_CROPS) {
      cropMap.set(crop.id, {
        crop_id: crop.id,
        crop_name: crop.name,
        total: 0,
        no_obvious_issue: 0,
        possible_indicators: 0,
        needs_verification: 0,
        unable_to_determine: 0,
      });
    }

    for (const scan of scans) {
      const entry = cropMap.get(scan.crop_id);
      if (!entry) continue;
      entry.total += 1;
      if (scan.screening_status === 'No obvious issue detected') entry.no_obvious_issue += 1;
      else if (scan.screening_status === 'Possible disease indicators') entry.possible_indicators += 1;
      else if (scan.screening_status === 'Needs further verification') entry.needs_verification += 1;
      else entry.unable_to_determine += 1;
    }

    const monthBucket = new Map<string, { month: string; total: number; healthy: number; flagged: number }>();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (const scan of [...scans].reverse()) {
      const dt = new Date(scan.created_at);
      if (Number.isNaN(dt.getTime())) continue;
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      const label = `${monthNames[dt.getMonth()]} ${dt.getFullYear()}`;
      const existing = monthBucket.get(key) ?? { month: label, total: 0, healthy: 0, flagged: 0 };
      existing.total += 1;
      if (scan.screening_status === 'No obvious issue detected') {
        existing.healthy += 1;
      } else {
        existing.flagged += 1;
      }
      monthBucket.set(key, existing);
    }

    return {
      total_scans: scans.length,
      demo_scans_count: scans.filter((s) => s.is_demo).length,
      real_scans_count: scans.filter((s) => !s.is_demo).length,
      status_counts: statusCounts,
      crop_breakdown: Array.from(cropMap.values()),
      monthly_trends: Array.from(monthBucket.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, val]) => val),
      storage_mode: this.storageMode,
      generated_at: new Date().toISOString(),
    };
  }

  resetDemoData(): CropScan[] {
    const db = this.readDb();
    db.scans = [...SEED_DEMO_SCANS];
    db.feedback = [];
    this.writeDb(db);
    return db.scans;
  }
}

export const dbRepository: DatabaseRepository = new LocalJsonRepository();
