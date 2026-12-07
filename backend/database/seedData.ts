import type {
  Advisory,
  CropScan,
  ModelVersion,
  UserProfile,
} from '../../shared/types.ts';
import { ASSET_URLS, SEED_CROPS } from './cropsCatalog.ts';
import { SEED_DISEASES } from './diseasesCatalog.ts';

export { ASSET_URLS, SEED_CROPS, SEED_DISEASES };

export const DEFAULT_DEMO_USER: UserProfile = {
  id: 'usr_demo_farmer_01',
  name: 'Rameshbhai Patel',
  email: 'demo.farmer@krishit-ai.local',
  region: 'Anand, Gujarat',
  preferred_language: 'en',
  is_demo_user: true,
  created_at: '2026-09-15T08:00:00.000Z',
};

export const SEED_ADVISORIES: Advisory[] = [
  {
    id: 'adv_tomato_early_blight_en',
    disease_id: 'tomato_early_blight',
    language: 'en',
    content:
      'Early Blight typically begins on older lower tomato leaves as brown concentric spots. Focus first on canopy airflow, soil-level irrigation, and removing badly withered lower debris before seeking local agronomic confirmation.',
    key_points: [
      'Inspect older lower leaves for bullseye-style concentric rings.',
      'Switch to root-zone watering and mulch soil to curb splash.',
      'Confirm visually similar leaf spots with a local KVK specialist.',
    ],
    source_reference: 'FAO & ICAR Solanaceous Crop Advisory',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_tomato_early_blight_gu',
    disease_id: 'tomato_early_blight',
    language: 'gu',
    content:
      'ટામેટામાં આગોતરો સુકારો (Early Blight) સામાન્ય રીતે નીચેના જૂના પાંદડા પર ઘેરા કથ્થઈ ગોળાકાર ડાઘા તરીકે શરૂ થાય છે. જમીન પાસે ટપક સિંચાઈનો ઉપયોગ કરો, હવાની અવરજવર જાળવો અને ચોક્કસ નિદાન માટે કૃષિ વિજ્ઞાન કેન્દ્ર (KVK) ના નિષ્ણાતની સલાહ લો.',
    key_points: [
      'નીચેના જૂના પાંદડા પર ગોળાકાર વલય જેવા ડાઘાની નિયમિત તપાસ કરો.',
      'પાંદડા ભીના ન થાય તે માટે મૂળ પાસે જ પિયત આપો અને મલ્ચિંગ કરો.',
      'કોઈપણ દવાનો છંટકાવ કરતા પહેલા સ્થાનિક કૃષિ નિષ્ણાત દ્વારા રોગની પુષ્ટિ કરાવો.',
    ],
    source_reference: 'FAO & ICAR Solanaceous Crop Advisory (Gujarati Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_tomato_early_blight_hi',
    disease_id: 'tomato_early_blight',
    language: 'hi',
    content:
      'टमाटर में अगेती झुलसा (Early Blight) प्रायः निचली पुरानी पत्तियों पर गहरे भूरे गोल धब्बों के रूप में शुरू होता है। पत्तियों को सूखा रखने के लिए जड़ के पास सिंचाई करें, हवा का संचार बढ़ाएं और पुष्टि के लिए कृषि विज्ञान केंद्र (KVK) के विशेषज्ञ से सलाह लें।',
    key_points: [
      'निचली पुरानी पत्तियों पर गोल छल्ले जैसे धब्बों की नियमित जांच करें।',
      'मिट्टी के छींटे रोकने के लिए मल्चिंग और ड्रिप सिंचाई अपनाएं।',
      'किसी भी उपचार से पहले स्थानीय कृषि विशेषज्ञ से रोग की पुष्टि अवश्य कराएं।',
    ],
    source_reference: 'FAO & ICAR Solanaceous Crop Advisory (Hindi Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_tomato_late_blight_en',
    disease_id: 'tomato_late_blight',
    language: 'en',
    content:
      'Late Blight advances rapidly in cool, foggy, or rainy weather. Watch for irregular water-soaked dark patches without concentric rings and contact local agricultural extension officers promptly if spread accelerates.',
    key_points: [
      'Scout closely after cool nights with fog, dew, or rain.',
      'Check leaf undersides in the morning for faint white downy margins.',
      'Seek rapid field confirmation from local agronomists.',
    ],
    source_reference: 'ICAR Late Blight Field Guide',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_tomato_late_blight_gu',
    disease_id: 'tomato_late_blight',
    language: 'gu',
    content:
      'પાછોતરો સુકારો (Late Blight) ઠંડા, ધુમ્મસવાળા અથવા વરસાદી હવામાનમાં ખૂબ ઝડપથી ફેલાય છે. પાંદડા પર પાણી ભરાયેલા હોય તેવા કાળાશ પડતા ધાબા દેખાય તો તરત જ સ્થાનિક કૃષિ નિષ્ણાતનો સંપર્ક કરો.',
    key_points: [
      'ઠંડી રાત અને સવારના ઝાકળ પછી ખેતરની નિયમિત તપાસ કરો.',
      'સવારના સમયે પાંદડાની નીચેની બાજુ સફેદ ફૂગ જેવી કિનારી તપાસો.',
      'ઝડપી ફેલાવો અટકાવવા તાત્કાલિક કૃષિ નિષ્ણાતનું માર્ગદર્શન લો.',
    ],
    source_reference: 'ICAR Late Blight Field Guide (Gujarati Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_tomato_late_blight_hi',
    disease_id: 'tomato_late_blight',
    language: 'hi',
    content:
      'पछेती झुलसा (Late Blight) ठंडे, कोहरे या बारिश वाले मौसम में बहुत तेजी से फैलता है। पत्तियों पर अनियमित गीले गहरे धब्बे दिखने पर तुरंत स्थानीय कृषि विशेषज्ञ से संपर्क करें।',
    key_points: [
      'ठंडी रात और कोहरे के बाद फसल की नियमित निगरानी करें।',
      'सुबह के समय पत्ती की निचली सतह पर हल्की सफेद परत की जांच करें।',
      'तेजी से फैलने वाले लक्षणों पर तुरंत कृषि अधिकारी से पुष्टि कराएं।',
    ],
    source_reference: 'ICAR Late Blight Field Guide (Hindi Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_rice_blast_en',
    disease_id: 'rice_blast',
    language: 'en',
    content:
      'Rice Blast produces diamond- or spindle-shaped gray spots with brown margins on leaves and can damage panicle necks during cool, dewy nights. Avoid excess nitrogen top-dressing and consult local KVK advisors early if neck symptoms appear.',
    key_points: [
      'Check leaves after cool humid nights for spindle-shaped lesions.',
      'Apply nitrogen in balanced split doses rather than heavy single applications.',
      'Keep bunds weed-free and seek local KVK verification promptly if panicles turn chalky.',
    ],
    source_reference: 'ICAR-NRRI Rice Blast Integrated Advisory',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_rice_blast_gu',
    disease_id: 'rice_blast',
    language: 'gu',
    content:
      'ડાંગરમાં કરમોડી (Rice Blast) રોગમાં પાંદડા પર આંખ જેવા આકારના રાખોડી કેન્દ્ર અને કથ્થઈ કિનારીવાળા ડાઘા દેખાય છે. વધારે પડતા નાઈટ્રોજન ખાતરથી બચો અને ડુંડીની ડોક પાસે લક્ષણો દેખાય તો તરત જ KVK નિષ્ણાતની સલાહ લો.',
    key_points: [
      'ઠંડી અને ઝાકળવાળી રાત્રિ પછી પાંદડા પર આંખ જેવા ડાઘાની તપાસ કરો.',
      'નાઈટ્રોજન ખાતર સંતુલિત અને હપ્તામાં આપો.',
      'શેઢા-પાળા પરનું નીંદણ દૂર રાખો અને નિદાન માટે કૃષિ નિષ્ણાતનો સંપર્ક કરો.',
    ],
    source_reference: 'ICAR-NRRI Rice Blast Advisory (Gujarati Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_rice_blast_hi',
    disease_id: 'rice_blast',
    language: 'hi',
    content:
      'धान का झोंका रोग (Rice Blast) पत्तियों पर आंख के आकार के भूरे किनारे और स्लेटी केंद्र वाले धब्बे बनाता है। अत्यधिक नाइट्रोजन उर्वरक से बचें और बाली की गर्दन प्रभावित होने पर तुरंत कृषि विज्ञान केंद्र (KVK) से परामर्श लें।',
    key_points: [
      'ठंडी व ओस भरी रातों के बाद पत्तियों पर आंख जैसे धब्बों की निगरानी करें।',
      'नाइट्रोजन उर्वरक को संतुलित और विभाजित मात्रा में दें।',
      'मेड़ों से खरपतवार हटाएं और सटीक मार्गदर्शन के लिए कृषि विशेषज्ञ से मिलें।',
    ],
    source_reference: 'ICAR-NRRI Rice Blast Advisory (Hindi Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_wheat_yellow_rust_en',
    disease_id: 'wheat_yellow_rust',
    language: 'en',
    content:
      'Yellow (Stripe) Rust forms bright yellow powdery pustules arranged in neat parallel stripes along wheat leaves during cool winter mornings. Scout borders early and notify regional agricultural extension officers if powdery yellow dust rubs onto fingers.',
    key_points: [
      'Look for linear yellow stripes running between leaf veins.',
      'Grow regionally recommended rust-resistant wheat varieties.',
      'Report early winter outbreaks to your nearest KVK or extension unit.',
    ],
    source_reference: 'ICAR-IIWBR Wheat Rust Surveillance Advisory',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_wheat_yellow_rust_gu',
    disease_id: 'wheat_yellow_rust',
    language: 'gu',
    content:
      'ઘઉંમાં પીળો ગેરુ (Yellow Rust) ઠંડી સવારમાં પાંદડા પર સીધી લીટીમાં પીળા પાવડર જેવા ટપકાં રૂપે દેખાય છે. પ્રતિકારક જાતોનું વાવેતર કરો અને પ્રારંભિક લક્ષણો દેખાય તો તરત જ સ્થાનિક કૃષિ અધિકારીને જાણ કરો.',
    key_points: [
      'પાંદડાની નસો વચ્ચે સીધી લાઈનમાં પીળા પાવડર જેવા ડાઘા ઓળખો.',
      'કૃષિ યુનિવર્સિટી દ્વારા ભલામણ કરેલ ગેરુ પ્રતિકારક જાતો પસંદ કરો.',
      'ખેતરમાં ફેલાવો દેખાય તો તાત્કાલિક KVK નિષ્ણાતનું માર્ગદર્શન લો.',
    ],
    source_reference: 'ICAR-IIWBR Wheat Rust Advisory (Gujarati Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'adv_wheat_yellow_rust_hi',
    disease_id: 'wheat_yellow_rust',
    language: 'hi',
    content:
      'गेहूं का पीला रतुआ (Yellow Rust) ठंडे मौसम में पत्तियों पर सीधी धारियों में पीले पाउडर जैसे फफोलों के रूप में दिखाई देता है। रतुआ-रोधी किस्में बोएं और शुरुआती लक्षण दिखते ही स्थानीय कृषि विशेषज्ञ को सूचित करें।',
    key_points: [
      'पत्तियों की नसों के बीच सीधी पंक्तियों में पीले पाउडर की जांच करें।',
      'क्षेत्रीय कृषि विश्वविद्यालय द्वारा अनुशंसित प्रतिरोधी किस्में चुनें।',
      'शुरुआती संक्रमण पर तुरंत KVK अधिकारी से पुष्टि और सलाह लें।',
    ],
    source_reference: 'ICAR-IIWBR Wheat Rust Advisory (Hindi Adaptation)',
    verification_status: 'Verified Agricultural Reference',
  },
];

export const SEED_MODEL_VERSIONS: ModelVersion[] = [
  {
    id: 'mdl_gemini_vision_v1',
    model_name: 'Gemini Multimodal Preliminary Screener',
    architecture: 'Gemini Vision (gemini-4-hydrogen via server-side @google/genai)',
    role: 'Preliminary Multimodal Screening',
    version: '1.0-preliminary',
    status: 'Active',
    dataset_plan: 'General multimodal visual reasoning; NOT a scientifically calibrated crop disease classifier.',
    evaluation_metrics: {
      status: 'Not applicable — general vision screening only (uncalibrated confidence categories)',
      per_class_precision: null,
      per_class_recall: null,
      f1_score: null,
      confusion_matrix: null,
      field_image_evaluation: 'Pending independent field-image benchmarking protocol',
    },
    notes:
      'Currently powers structured visual symptom observation, image suitability checking, and preliminary next-step guidance for Tomato, Potato, and Bell Pepper while clearly communicating uncertainty.',
    created_at: '2026-10-01T00:00:00.000Z',
  },
  {
    id: 'mdl_mobilenetv2_planned',
    model_name: 'Krishit-MobileNetV2 (Planned Research Classifier)',
    architecture: 'MobileNetV2 transfer learning (TensorFlow / PyTorch export)',
    role: 'Planned Dedicated Classifier',
    version: '0.0-roadmap',
    status: 'Planned — Not Yet Trained',
    dataset_plan:
      'PlantVillage research subset (license & provenance verified) with strict stratified train/validation/test splits plus independent real-world field-image test set.',
    evaluation_metrics: {
      status: 'Not yet trained — no evaluation metrics claimed',
      per_class_precision: null,
      per_class_recall: null,
      f1_score: null,
      confusion_matrix: null,
      field_image_evaluation: 'Planned post-training on field imagery collected across Gujarat farms',
    },
    notes:
      'Designed as a separate inference microservice behind the same screening contract so trained model outputs remain distinct from Gemini multimodal explanations.',
    created_at: '2026-10-01T00:00:00.000Z',
  },
  {
    id: 'mdl_efficientnetb0_planned',
    model_name: 'Krishit-EfficientNetB0 (Optional Comparison Baseline)',
    architecture: 'EfficientNetB0 transfer learning benchmark',
    role: 'Planned Dedicated Classifier',
    version: '0.0-roadmap',
    status: 'Planned — Not Yet Trained',
    dataset_plan: 'Identical train/validation/test split and real field-image test benchmark as MobileNetV2 for fair latency vs. accuracy comparison.',
    evaluation_metrics: {
      status: 'Not yet trained — no evaluation metrics claimed',
      per_class_precision: null,
      per_class_recall: null,
      f1_score: null,
      confusion_matrix: null,
      field_image_evaluation: 'Planned comparative field evaluation',
    },
    notes:
      'Optional heavier comparison architecture to benchmark edge deployment trade-offs against MobileNetV2.',
    created_at: '2026-10-01T00:00:00.000Z',
  },
];

export const SEED_DEMO_SCANS: CropScan[] = [
  {
    id: 'SCN-2026-1041',
    user_id: DEFAULT_DEMO_USER.id,
    crop_id: 'tomato',
    crop_type: 'Tomato',
    image_url: ASSET_URLS.sampleLeafScan,
    storage_reference: 'demo-asset://sample_leaf_scan',
    visual_observations: [
      'Lower-right leaflet exhibits several dark brown, roughly circular spots with subtle concentric banding.',
      'Mild yellowing is visible immediately bordering the affected leaflet margin.',
      'Upper and left leaflets remain uniformly green without wilting or water-soaked necrosis.',
    ],
    possible_condition: 'Possible Early Blight indicators (needs verification)',
    confidence_level: 'Moderate',
    screening_status: 'Possible disease indicators',
    possible_symptoms: [
      'Dark concentric brown lesions on older leaflet tissue',
      'Localized marginal yellowing around spots',
    ],
    recommended_next_steps: [
      'Inspect other older lower leaves on the same plant and adjacent rows for similar concentric spots.',
      'Avoid overhead irrigation and keep lower foliage clear of soil splash using mulch.',
      'Share clear photos of both upper and lower leaf surfaces with a local Krishi Vigyan Kendra (KVK) agronomist for confirmation before taking treatment steps.',
    ],
    image_quality: 'Good',
    limitations: [
      'This is a clearly labeled demonstration record illustrating structured visual screening.',
      'Visual leaf screening cannot replace laboratory or field-agronomist confirmation; bacterial or fungal leaf spots can overlap visually.',
    ],
    is_valid_plant_leaf: true,
    differential_notes: 'Early-stage Septoria leaf spot or nutrient stress can occasionally resemble early Alternaria spots.',
    screening_engine: 'demo-reference',
    is_demo: true,
    created_at: '2026-11-28T09:15:00.000Z',
  },
  {
    id: 'SCN-2026-1038',
    user_id: DEFAULT_DEMO_USER.id,
    crop_id: 'potato',
    crop_type: 'Potato',
    image_url: ASSET_URLS.cropPotato,
    storage_reference: 'demo-asset://crop_potato',
    visual_observations: [
      'Canopy leaves show even dark-green pigmentation with crisp leaflet edges.',
      'No obvious necrotic blotches, dark water-soaked tips, or white downy margins visible in the photographed area.',
    ],
    possible_condition: 'No obvious foliar disease indicators observed',
    confidence_level: 'Moderate',
    screening_status: 'No obvious issue detected',
    possible_symptoms: [],
    recommended_next_steps: [
      'Continue weekly morning scouting, especially after cool or foggy nights.',
      'Maintain ridge earthing-up and avoid waterlogging in furrows.',
    ],
    image_quality: 'Good',
    limitations: [
      'Demonstration record — wide canopy photographs may miss hidden lesions on leaf undersides or lower stems.',
    ],
    is_valid_plant_leaf: true,
    screening_engine: 'demo-reference',
    is_demo: true,
    created_at: '2026-11-22T07:40:00.000Z',
  },
  {
    id: 'SCN-2026-1033',
    user_id: DEFAULT_DEMO_USER.id,
    crop_id: 'bell_pepper',
    crop_type: 'Bell Pepper',
    image_url: ASSET_URLS.cropPepper,
    storage_reference: 'demo-asset://crop_pepper',
    visual_observations: [
      'Leaves appear predominantly healthy and glossy green around developing fruit.',
      'Some shaded lower leaves are partially obscured, preventing full inspection of underside spots.',
    ],
    possible_condition: 'No obvious foliar disease indicators observed',
    confidence_level: 'Low',
    screening_status: 'Needs further verification',
    possible_symptoms: ['Partial canopy occlusion limits lower-leaf assessment'],
    recommended_next_steps: [
      'Capture a closer, single-leaf photograph in diffused daylight if specks or leaf drop are noticed.',
      'Keep foliage dry during watering and inspect leaf undersides for water-soaked bacterial specks.',
    ],
    image_quality: 'Fair',
    limitations: [
      'Demonstration record — multi-leaf field frame makes fine specks harder to evaluate reliably.',
    ],
    is_valid_plant_leaf: true,
    screening_engine: 'demo-reference',
    is_demo: true,
    created_at: '2026-11-12T10:20:00.000Z',
  },
  {
    id: 'SCN-2026-1025',
    user_id: DEFAULT_DEMO_USER.id,
    crop_id: 'tomato',
    crop_type: 'Tomato',
    image_url: ASSET_URLS.cropTomato,
    storage_reference: 'demo-asset://crop_tomato',
    visual_observations: [
      'Foliage surrounding fruit cluster shows uniform green color without dark blotches or curling.',
      'Stems and fruit skins visible in frame appear intact.',
    ],
    possible_condition: 'No obvious foliar disease indicators observed',
    confidence_level: 'Moderate',
    screening_status: 'No obvious issue detected',
    possible_symptoms: [],
    recommended_next_steps: [
      'Keep plants staked cleanly and maintain drip irrigation at the base.',
      'Re-screen if lower leaves begin yellowing during humid weather.',
    ],
    image_quality: 'Good',
    limitations: [
      'Demonstration record — screening reflects only the visible portion of the plant at the time of capture.',
    ],
    is_valid_plant_leaf: true,
    screening_engine: 'demo-reference',
    is_demo: true,
    created_at: '2026-10-19T08:50:00.000Z',
  },
];
