import type {
  Advisory,
  AppHealthResponse,
  CropId,
  CropInfo,
  CropScan,
  DiseaseClass,
  LanguageCode,
  ModelVersion,
  ReportSummary,
  ScanFeedback,
  ScreeningResult,
  WeatherInsightData,
} from '../../shared/types.ts';

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const data = (await response.json().catch(() => ({}))) as T & { error?: string; code?: string };
  if (!response.ok) {
    const err = new Error(data.error || `Request failed with status ${response.status}`) as Error & {
      status?: number;
      code?: string;
    };
    err.status = response.status;
    err.code = data.code;
    throw err;
  }

  return data;
}

export const krishitApi = {
  getHealth: () => apiFetch<AppHealthResponse>('/api/health'),

  getCrops: async (): Promise<CropInfo[]> => {
    const data = await apiFetch<{ crops: CropInfo[] }>('/api/crops');
    return data.crops;
  },

  getDiseases: async (params?: { crop?: string; search?: string }): Promise<DiseaseClass[]> => {
    const qs = new URLSearchParams();
    if (params?.crop && params.crop !== 'all') qs.set('crop', params.crop);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    const data = await apiFetch<{ diseases: DiseaseClass[] }>(`/api/diseases${suffix}`);
    return data.diseases;
  },

  getAdvisories: async (diseaseId: string, language?: LanguageCode): Promise<Advisory[]> => {
    const suffix = language ? `?language=${encodeURIComponent(language)}` : '';
    const data = await apiFetch<{ advisories: Advisory[] }>(
      `/api/advisories/${encodeURIComponent(diseaseId)}${suffix}`
    );
    return data.advisories;
  },

  getScans: async (params?: { crop?: string; status?: string; search?: string }): Promise<{
    scans: CropScan[];
    storage_mode: string;
  }> => {
    const qs = new URLSearchParams();
    if (params?.crop && params.crop !== 'all') qs.set('crop', params.crop);
    if (params?.status && params.status !== 'all') qs.set('status', params.status);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiFetch<{ scans: CropScan[]; storage_mode: string }>(`/api/scans${suffix}`);
  },

  getScanById: (id: string) =>
    apiFetch<{ scan: CropScan; feedback: ScanFeedback[] }>(`/api/scans/${encodeURIComponent(id)}`),

  submitScan: (payload: {
    imageBase64: string;
    mimeType: string;
    cropId: CropId;
    language: LanguageCode;
  }) =>
    apiFetch<{ scan: CropScan; result: ScreeningResult }>('/api/scan', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteScan: (id: string) =>
    apiFetch<{ deleted: boolean; id: string }>(`/api/scans/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  resetDemoScans: () =>
    apiFetch<{ scans: CropScan[]; message: string }>('/api/scans/reset-demo', {
      method: 'POST',
    }),

  sendAssistantMessage: (payload: {
    message: string;
    language: LanguageCode;
    history: Array<{ role: 'user' | 'assistant'; content: string }>;
    scanId?: string;
  }) =>
    apiFetch<{
      reply: string;
      language: LanguageCode;
      scan_context_id: string | null;
      timestamp: string;
    }>('/api/assistant', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitFeedback: (payload: { scan_id: string; helpful: boolean; user_feedback: string }) =>
    apiFetch<{ feedback: ScanFeedback }>('/api/feedback', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getReportsSummary: () => apiFetch<ReportSummary>('/api/reports/summary'),

  getModelInfo: () =>
    apiFetch<{ models: ModelVersion[]; separation_notice: string }>('/api/model/info'),

  getWeather: () => apiFetch<WeatherInsightData>('/api/weather'),
};
