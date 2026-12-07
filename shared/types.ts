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

export interface WeatherInsightData {
  mode: 'demo' | 'live';
  provider_configured: boolean;
  location: string;
  observed_at: string;
  temperature_c: number;
  humidity_percent: number;
  rainfall_mm: number;
  wind_speed_kmh: number;
  condition: string;
  disclaimer: string;
  farming_guidance: Array<{
    title: string;
    category: string;
    advice: string;
  }>;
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
