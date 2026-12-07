import type {
  Advisory,
  AppHealthResponse,
  AssistantReplyPayload,
  CropInfo,
  CropScan,
  DiseaseClass,
  GeocodingSearchResult,
  LanguageCode,
  LiveWeatherPayload,
  ModelVersion,
  ReportSummary,
  ScanFeedback,
  ScanSupportedCropId,
  ScreeningResult,
  WeatherContextForAssistant,
  WeatherLocation,
} from '../../shared/types.ts';

export type ApiError = Error & {
  status?: number;
  code?: string;
};

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      ...init,
    });
  } catch {
    const netErr = new Error(
      'Unable to reach the Krishit AI server. Please verify your internet or local server connection and try again.'
    ) as ApiError;
    netErr.code = 'NETWORK_ERROR';
    throw netErr;
  }

  let data: (T & { error?: string; code?: string }) | null = null;
  try {
    data = (await response.json()) as T & { error?: string; code?: string };
  } catch {
    data = null;
  }

  if (!response.ok) {
    const err = new Error(
      data?.error || `Request failed with status ${response.status}. Please try again.`
    ) as ApiError;
    err.status = response.status;
    err.code = data?.code || `HTTP_${response.status}`;
    throw err;
  }

  if (data === null) {
    const parseErr = new Error('Received an invalid response from the server. Please retry.') as ApiError;
    parseErr.status = response.status;
    parseErr.code = 'INVALID_JSON_RESPONSE';
    throw parseErr;
  }

  return data;
}

export const krishitApi = {
  getHealth: () => apiFetch<AppHealthResponse>('/api/health'),

  getCrops: async (params?: { category?: string; search?: string }): Promise<CropInfo[]> => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== 'all') qs.set('category', params.category);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    const data = await apiFetch<{ crops: CropInfo[] }>(`/api/crops${suffix}`);
    return data.crops;
  },

  getCropById: (id: string) =>
    apiFetch<{
      crop: CropInfo;
      related_diseases: DiseaseClass[];
      related_crops: CropInfo[];
    }>(`/api/crops/${encodeURIComponent(id)}`),

  getDiseases: async (params?: {
    crop?: string;
    category?: string;
    search?: string;
  }): Promise<DiseaseClass[]> => {
    const qs = new URLSearchParams();
    if (params?.crop && params.crop !== 'all') qs.set('crop', params.crop);
    if (params?.category && params.category !== 'all') qs.set('category', params.category);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    const data = await apiFetch<{ diseases: DiseaseClass[] }>(`/api/diseases${suffix}`);
    return data.diseases;
  },

  getDiseaseById: (id: string, language?: LanguageCode) => {
    const suffix = language ? `?language=${encodeURIComponent(language)}` : '';
    return apiFetch<{
      disease: DiseaseClass;
      crop: CropInfo | null;
      related_diseases: DiseaseClass[];
      advisories: Advisory[];
    }>(`/api/diseases/${encodeURIComponent(id)}${suffix}`);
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
    cropId: ScanSupportedCropId;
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
    weatherContext?: WeatherContextForAssistant;
  }) =>
    apiFetch<AssistantReplyPayload>('/api/assistant', {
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

  getLiveWeather: (params: {
    latitude: number;
    longitude: number;
    name?: string;
    admin1?: string;
    country?: string;
    source?: WeatherLocation['source'];
    refresh?: boolean;
  }) => {
    const qs = new URLSearchParams({
      lat: String(params.latitude),
      lon: String(params.longitude),
    });
    if (params.name) qs.set('name', params.name);
    if (params.admin1) qs.set('admin1', params.admin1);
    if (params.country) qs.set('country', params.country);
    if (params.source) qs.set('source', params.source);
    if (params.refresh) qs.set('refresh', 'true');
    return apiFetch<LiveWeatherPayload>(`/api/weather?${qs.toString()}`);
  },

  searchWeatherLocations: (query: string) =>
    apiFetch<{ query: string; results: GeocodingSearchResult[]; data_source: 'Open-Meteo' }>(
      `/api/weather/search?q=${encodeURIComponent(query)}`
    ),

  reverseGeocodeLocation: (latitude: number, longitude: number) =>
    apiFetch<{ location: WeatherLocation }>(
      `/api/weather/reverse?lat=${encodeURIComponent(String(latitude))}&lon=${encodeURIComponent(String(longitude))}`
    ),
};
