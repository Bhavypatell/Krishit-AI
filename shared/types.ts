export type LanguageCode = 'en' | 'gu' | 'hi';

export type CropCategory = 'Cereals' | 'Pulses' | 'Vegetables' | 'Fruits' | 'Cash Crops';

export type ScanSupportedCropId = 'tomato' | 'potato' | 'bell_pepper';

export type CropId =
  | 'rice'
  | 'wheat'
  | 'maize'
  | 'chickpea'
  | 'pigeon_pea'
  | 'green_gram'
  | 'tomato'
  | 'potato'
  | 'bell_pepper'
  | 'brinjal'
  | 'chilli'
  | 'okra'
  | 'onion'
  | 'cabbage'
  | 'cauliflower'
  | 'mango'
  | 'banana'
  | 'grapes'
  | 'citrus'
  | 'pomegranate'
  | 'cotton'
  | 'sugarcane'
  | 'groundnut'
  | 'soybean';

export type ScreeningStatus =
  | 'No obvious issue detected'
  | 'Possible disease indicators'
  | 'Needs further verification'
  | 'Unable to determine';

export type ConfidenceLevel = 'Low' | 'Moderate' | 'High' | 'Insufficient Evidence';

export type ImageQuality = 'Good' | 'Fair' | 'Poor' | 'Not a Plant Leaf';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  region: string;
  preferred_language: LanguageCode;
  is_demo_user: boolean;
  created_at: string;
}

export interface ScreeningResult {
  crop: string;
  visual_observations: string[];
  possible_condition: string;
  confidence_level: ConfidenceLevel;
  screening_status: ScreeningStatus;
  possible_symptoms: string[];
  recommended_next_steps: string[];
  image_quality: ImageQuality;
  limitations: string[];
  is_valid_plant_leaf: boolean;
  differential_notes?: string;
}

export interface CropScan {
  id: string;
  user_id: string;
  crop_id: ScanSupportedCropId;
  crop_type: string;
  image_url: string;
  storage_reference: string;
  visual_observations: string[];
  possible_condition: string;
  confidence_level: ConfidenceLevel;
  screening_status: ScreeningStatus;
  possible_symptoms: string[];
  recommended_next_steps: string[];
  image_quality: ImageQuality;
  limitations: string[];
  is_valid_plant_leaf: boolean;
  differential_notes?: string;
  screening_engine: 'gemini-vision-preliminary' | 'demo-reference';
  is_demo: boolean;
  created_at: string;
}

export interface CropInfo {
  id: CropId;
  crop_name: string;
  localized_names?: {
    gu: string;
    hi: string;
  };
  scientific_name: string;
  category: CropCategory;
  image_url: string;
  description: string;
  localized_summary?: {
    gu: string;
    hi: string;
  };
  growing_season: string;
  growing_conditions: {
    temperature_c: string;
    sunlight: string;
    humidity: string;
    spacing: string;
    rainfall?: string;
  };
  climate_requirements: string;
  watering_considerations: string[];
  soil_information: {
    type: string;
    ph_range: string;
    drainage: string;
    organic_matter: string;
  };
  common_pests: string[];
  visible_symptoms: string[];
  preventive_care: string[];
  harvesting_information: string;
  suitable_farming_conditions: string;
  seasonal_considerations: string;
  reference_sources: string[];
  related_disease_ids: string[];
  has_validated_disease_model: boolean;
}

export interface DiseaseClass {
  id: string;
  crop_id: CropId;
  crop_name: string;
  crop_category: CropCategory;
  disease_name: string;
  localized_names?: {
    gu: string;
    hi: string;
  };
  pathogen_type: 'Healthy Baseline' | 'Fungal' | 'Oomycete' | 'Bacterial' | 'Viral' | 'Phytoplasma';
  pathogen_name: string;
  common_visible_symptoms: string[];
  general_causes: string[];
  environmental_risk_factors: string[];
  spread_conditions: string[];
  preventive_practices: string[];
  general_management_guidance: string[];
  when_to_seek_expert: string[];
  source_reference: string;
  verification_status: 'Verified Agricultural Reference';
}

export interface Advisory {
  id: string;
  disease_id: string;
  language: LanguageCode;
  content: string;
  key_points: string[];
  source_reference: string;
  verification_status: 'Verified Agricultural Reference' | 'Educational Summary';
}

export interface ScanFeedback {
  id: string;
  scan_id: string;
  helpful: boolean;
  user_feedback: string;
  created_at: string;
}

export interface ModelVersion {
  id: string;
  model_name: string;
  architecture: string;
  role: 'Preliminary Multimodal Screening' | 'Planned Dedicated Classifier';
  version: string;
  status: 'Active' | 'Planned — Not Yet Trained';
  dataset_plan: string;
  evaluation_metrics: {
    status: string;
    per_class_precision: string | null;
    per_class_recall: string | null;
    f1_score: string | null;
    confusion_matrix: string | null;
    field_image_evaluation: string | null;
  };
  notes: string;
  created_at: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  followUpQuestions?: string[];
  uncertaintyNote?: string;
  expertReferralNeeded?: boolean;
}

export interface AssistantReplyPayload {
  reply: string;
  follow_up_questions: string[];
  uncertainty_note?: string;
  expert_referral_needed: boolean;
  language: LanguageCode;
  scan_context_id: string | null;
  timestamp: string;
}

export interface AssistantSession {
  id: string;
  title: string;
  language: LanguageCode;
  scanId: string;
  messages: AssistantMessage[];
  updatedAt: string;
}

export type WeatherCropId =
  | 'tomato'
  | 'potato'
  | 'rice'
  | 'wheat'
  | 'cotton'
  | 'maize'
  | 'chilli'
  | 'groundnut'
  | 'soybean'
  | 'sugarcane';

export type WeatherIconKey =
  | 'sun'
  | 'moon'
  | 'partly-cloudy-day'
  | 'partly-cloudy-night'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'heavy-rain'
  | 'snow'
  | 'thunderstorm';

export interface WeatherLocation {
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  source: 'geolocation' | 'search' | 'default';
}

export interface GeocodingSearchResult {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  country_code?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  population?: number;
}

export interface CurrentWeatherData {
  observed_time: string;
  temperature_c: number;
  feels_like_c: number;
  relative_humidity_percent: number;
  wind_speed_kmh: number;
  wind_direction_deg: number;
  wind_direction_cardinal: string;
  rainfall_mm: number;
  precipitation_mm: number;
  cloud_cover_percent: number;
  weather_code: number;
  condition_label: string;
  condition_localized: {
    en: string;
    gu: string;
    hi: string;
  };
  icon: WeatherIconKey;
  is_day: boolean;
  sunrise: string | null;
  sunset: string | null;
  uv_index: number | null;
  uv_index_max_today: number | null;
}

export interface HourlyWeatherPoint {
  time: string;
  temperature_c: number;
  relative_humidity_percent: number | null;
  rain_probability_percent: number | null;
  expected_rainfall_mm: number;
  wind_speed_kmh: number | null;
  uv_index: number | null;
  weather_code: number;
  condition_label: string;
  icon: WeatherIconKey;
  is_day: boolean;
}

export interface DailyWeatherPoint {
  date: string;
  weather_code: number;
  condition_label: string;
  condition_localized: {
    en: string;
    gu: string;
    hi: string;
  };
  icon: WeatherIconKey;
  temp_min_c: number;
  temp_max_c: number;
  rain_probability_max_percent: number | null;
  rainfall_sum_mm: number;
  wind_speed_max_kmh: number;
  uv_index_max: number | null;
  sunrise: string | null;
  sunset: string | null;
}

export interface ModeledSoilData {
  available: boolean;
  surface_temperature_0cm_c: number | null;
  surface_moisture_0_to_1cm_m3m3: number | null;
  surface_moisture_percent: number | null;
  estimate_time: string | null;
  source_label: string;
  disclaimer: string;
}

export type AgriculturalInsightCategory = 'rainfall' | 'temperature' | 'humidity' | 'wind' | 'soil';

export interface AgriculturalWeatherInsightItem {
  category: AgriculturalInsightCategory;
  severity: 'info' | 'watch' | 'advisory';
  title: string;
  metric_summary: string;
  summary: string;
  considerations: string[];
  caveat: string;
}

export interface CropWeatherThresholds {
  crop_id: WeatherCropId;
  crop_name: string;
  optimal_temp_min_c: number;
  optimal_temp_max_c: number;
  heat_stress_c: number;
  cold_stress_c: number;
  fungal_humidity_watch_percent: number;
  heavy_rain_24h_mm: number;
  waterlogging_sensitivity: 'High' | 'Moderate' | 'Low';
  reference_source: string;
}

export interface CropWeatherAdvisory {
  crop_id: WeatherCropId;
  crop_name: string;
  suitability_status: 'Favourable' | 'Watch Conditions' | 'Environmental Stress Alert';
  thresholds: CropWeatherThresholds;
  suitability_observations: string[];
  stress_indicators: string[];
  rainfall_considerations: string[];
  irrigation_considerations: string[];
  monitoring_suggestions: string[];
  scientific_note: string;
}

export interface LiveWeatherPayload {
  location: WeatherLocation;
  current: CurrentWeatherData;
  hourly_24h: HourlyWeatherPoint[];
  daily_7d: DailyWeatherPoint[];
  modeled_soil: ModeledSoilData;
  agricultural_insights: AgriculturalWeatherInsightItem[];
  timezone: string;
  timezone_abbreviation: string;
  fetched_at: string;
  data_source: 'Open-Meteo';
  cache_hit: boolean;
  api_variables_used: {
    current: string[];
    hourly: string[];
    daily: string[];
  };
}

export interface WeatherContextForAssistant {
  location_name: string;
  observed_time: string;
  timezone: string;
  selected_crop_id?: WeatherCropId;
  selected_crop_name?: string;
  current: {
    temperature_c: number;
    feels_like_c: number;
    condition: string;
    humidity_percent: number;
    wind_speed_kmh: number;
    wind_direction: string;
    rainfall_mm: number;
    cloud_cover_percent: number;
    uv_index: number | null;
    sunrise: string | null;
    sunset: string | null;
  };
  next_24h_summary: {
    min_temp_c: number;
    max_temp_c: number;
    max_rain_probability_percent: number | null;
    total_expected_rainfall_mm: number;
    hours_above_80_humidity: number;
  };
  daily_7d_summary: Array<{
    date: string;
    condition: string;
    temp_min_c: number;
    temp_max_c: number;
    rain_probability_max_percent: number | null;
    rainfall_sum_mm: number;
    wind_speed_max_kmh: number;
  }>;
  modeled_soil?: {
    surface_temperature_0cm_c: number | null;
    surface_moisture_percent: number | null;
  };
}

export interface ReportSummary {
  total_scans: number;
  demo_scans_count: number;
  real_scans_count: number;
  status_counts: Record<ScreeningStatus, number>;
  crop_breakdown: Array<{
    crop_id: ScanSupportedCropId;
    crop_name: string;
    total: number;
    no_obvious_issue: number;
    possible_indicators: number;
    needs_verification: number;
    unable_to_determine: number;
  }>;
  monthly_trends: Array<{
    month: string;
    total: number;
    healthy: number;
    flagged: number;
  }>;
  storage_mode: string;
  generated_at: string;
}

export interface AppHealthResponse {
  status: 'ok';
  service: string;
  gemini_configured: boolean;
  weather_configured: boolean;
  storage_mode: string;
  timestamp: string;
}
