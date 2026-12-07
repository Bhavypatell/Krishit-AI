import type {
  Advisory,
  CropInfo,
  CropScan,
  DiseaseClass,
  ModelVersion,
  UserProfile,
} from '../../shared/types.ts';

export const ASSET_URLS = {
  heroFarmland: '/src/assets/images/hero_farmland_1796659691535.jpg',
  cropTomato: '/src/assets/images/crop_tomato_1796659691925.jpg',
  cropPotato: '/src/assets/images/crop_potato_1796659692094.jpg',
  cropPepper: '/src/assets/images/crop_pepper_1796659693288.jpg',
  sampleLeafScan: '/src/assets/images/sample_leaf_scan_1796659693296.jpg',
} as const;

export const DEFAULT_DEMO_USER: UserProfile = {
  id: 'usr_demo_farmer_01',
  name: 'Rameshbhai Patel',
  email: 'demo.farmer@krishit-ai.local',
  region: 'Anand, Gujarat',
  preferred_language: 'en',
  is_demo_user: true,
  created_at: '2026-09-15T08:00:00.000Z',
};

export const SEED_CROPS: CropInfo[] = [
  {
    id: 'tomato',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    image_url: ASSET_URLS.cropTomato,
    description:
      'A high-value warm-season Solanaceous vegetable widely cultivated across Indian and global smallholder farms. Tomato foliage is sensitive to foliar humidity, splash-borne fungal spores, and bacterial pathogens, making routine lower-canopy inspection essential.',
    growing_conditions: {
      temperature_c: '21°C – 28°C (day) / 15°C – 20°C (night)',
      sunlight: 'Full sun (6–8 hours daily)',
      humidity: '50% – 70% relative humidity; avoid stagnant wet canopies',
      spacing: '45–60 cm between plants; 75–90 cm between rows with staking',
    },
    watering_considerations: [
      'Irrigate at the root zone using drip lines or furrow irrigation rather than overhead sprinklers to keep leaves dry.',
      'Maintain consistent soil moisture; abrupt swings between dry and saturated soil stress roots and promote blossom-end disorders.',
      'Water early in the morning so accidental leaf splashes dry quickly in daylight.',
    ],
    soil_information: {
      type: 'Well-drained sandy loam to clay loam rich in humus',
      ph_range: '6.0 – 6.8',
      drainage: 'High drainage required; raised beds reduce waterlogging during monsoon periods',
      organic_matter: 'Incorporate well-composted farmyard manure (FYM) before transplanting',
    },
    preventive_care: [
      'Rotate away from Solanaceous crops (tomato, potato, brinjal, pepper) for at least 2–3 seasons.',
      'Stake plants and prune lower senescing leaves touching soil to improve airflow.',
      'Use certified disease-free seedlings and sanitize pruning shears between rows.',
      'Inspect leaf undersides weekly during humid or cloudy weather.',
    ],
    seasonal_considerations:
      'In Gujarat and western India, Kharif and Rabi crops face distinct risks: monsoon rains elevate bacterial spot and blight pressure, while cool winter dews favor late blight and leaf mold in polyhouses.',
    related_disease_ids: [
      'tomato_healthy',
      'tomato_early_blight',
      'tomato_late_blight',
      'tomato_bacterial_spot',
      'tomato_leaf_mold',
    ],
  },
  {
    id: 'potato',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    image_url: ASSET_URLS.cropPotato,
    description:
      'A staple tuber crop grown extensively during cool Rabi seasons. Vigorous green foliage fuels tuber bulking; unchecked blight infections can rapidly defoliate a field within days if cool, misty conditions persist.',
    growing_conditions: {
      temperature_c: '15°C – 24°C optimal foliage and tuber bulking range',
      sunlight: 'Full sun (6+ hours daily)',
      humidity: 'Moderate humidity; prolonged leaf wetness (>10 hours) raises blight risk',
      spacing: '20–25 cm within ridges; 55–65 cm between ridges',
    },
    watering_considerations: [
      'Provide steady moisture during tuber initiation and bulking stages.',
      'Avoid waterlogging in furrows, which suffocates tubers and encourages soil-borne rots.',
      'Reduce irrigation gradually 10–14 days before harvest to allow tuber skins to cure.',
    ],
    soil_information: {
      type: 'Loose, friable sandy loam or silt loam for unobstructed tuber expansion',
      ph_range: '5.5 – 6.5 (slightly acidic soils reduce common scab pressure)',
      drainage: 'Well-formed ridges with free drainage between furrows',
      organic_matter: 'Well-decomposed compost applied ahead of ridge preparation',
    },
    preventive_care: [
      'Plant certified disease-free seed tubers from trusted agricultural agencies.',
      'Earth up ridges cleanly so developing tubers remain shielded from sunlight and washed-down spores.',
      'Destroy volunteer potato plants and cull piles near field borders before the new season.',
      'Scout low-lying, dew-retaining field pockets first every morning during foggy spells.',
    ],
    seasonal_considerations:
      'Cool winter nights (10°C–18°C) paired with morning fog or unseasonal drizzle represent peak late blight surveillance periods for Rabi potato belts.',
    related_disease_ids: ['potato_healthy', 'potato_early_blight', 'potato_late_blight'],
  },
  {
    id: 'bell_pepper',
    crop_name: 'Bell Pepper',
    scientific_name: 'Capsicum annuum',
    image_url: ASSET_URLS.cropPepper,
    description:
      'A warm-season sweet pepper grown both in open fields and protected shade-net/polyhouse structures. Bacterial leaf spot and environmental stress are leading causes of premature leaf drop and sunscald on exposed fruit.',
    growing_conditions: {
      temperature_c: '20°C – 29°C (day) / 16°C – 21°C (night)',
      sunlight: 'Full sun in open fields; 35%–50% shade nets in peak summer heat',
      humidity: '55% – 70%; avoid warm, rain-splashed dense canopies',
      spacing: '45 cm between plants; 60–75 cm between rows',
    },
    watering_considerations: [
      'Use drip irrigation with plastic or organic mulch to prevent soil splash onto lower leaves.',
      'Keep root-zone moisture even during flowering and fruit set to minimize flower drop.',
      'Avoid working in or handling pepper foliage while leaves are wet from dew or irrigation.',
    ],
    soil_information: {
      type: 'Fertile, well-aerated loamy soil with strong moisture retention and drainage',
      ph_range: '6.0 – 6.8',
      drainage: 'Essential; Capsicum roots are sensitive to standing water and Phytophthora root stress',
      organic_matter: 'Balanced compost and vermicompost blended into raised beds',
    },
    preventive_care: [
      'Source certified pathogen-free seed or nursery plugs and inspect transplants prior to planting.',
      'Mulch beds to block soil-to-leaf splash during rain events.',
      'Practice 2–3 year rotation with non-Solanaceous crops like maize, legumes, or brassicas.',
      'Promptly isolate and consult an agronomist if water-soaked angular leaf spots spread rapidly.',
    ],
    seasonal_considerations:
      'Warm, humid pre-monsoon and monsoon spells significantly accelerate bacterial spot spread; drip-irrigated raised beds and clean nursery stock provide the strongest early defense.',
    related_disease_ids: ['bell_pepper_healthy', 'bell_pepper_bacterial_spot'],
  },
];

export const SEED_DISEASES: DiseaseClass[] = [
  {
    id: 'tomato_healthy',
    crop_id: 'tomato',
    crop_name: 'Tomato',
    disease_name: 'Healthy',
    pathogen_type: 'Healthy Baseline',
    pathogen_name: 'No pathogen detected',
    common_visible_symptoms: [
      'Uniform deep-green leaf lamina with crisp serrated margins.',
      'No dark necrotic spots, concentric rings, velvety undersides, or water-soaked patches.',
      'Turgid petioles and steady new shoot growth without curling or chlorosis.',
    ],
    general_causes: [
      'Balanced soil nutrition, root-zone watering, clean transplants, and adequate canopy airflow.',
    ],
    environmental_risk_factors: [
      'Sudden transitions to prolonged high humidity, overhead watering, or nearby infected Solanaceous plots can still introduce stress.',
    ],
    preventive_practices: [
      'Continue weekly scouting of lower and inner canopy leaves.',
      'Maintain mulch cover and root-zone drip irrigation.',
      'Keep farm tools clean and record baseline leaf photos across growth stages.',
    ],
    when_to_seek_expert: [
      'If uniform yellowing, wilting despite moist soil, or rapid insect pressure appears even without leaf spots.',
    ],
    source_reference: 'ICAR Vegetable Crop Production & Extension Guide (Baseline Morphology)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'tomato_early_blight',
    crop_id: 'tomato',
    crop_name: 'Tomato',
    disease_name: 'Early Blight',
    pathogen_type: 'Fungal',
    pathogen_name: 'Alternaria solani (and related Alternaria species)',
    common_visible_symptoms: [
      'Dark brown to black spots initially appearing on older, lower leaves.',
      'Characteristic concentric rings ("target-board" or bullseye pattern) inside larger lesions.',
      'Yellowish chlorotic halo often surrounding older spots, followed by yellowing and premature leaf drop.',
    ],
    general_causes: [
      'Fungal spores surviving in infected crop residue, soil, or nearby Solanaceous weeds and splashing onto lower foliage.',
    ],
    environmental_risk_factors: [
      'Warm temperatures (24°C – 29°C) alternating with heavy dew, high humidity, or frequent rain splashes.',
      'Nutrient-stressed or heavy fruit-bearing older plants are more susceptible.',
    ],
    preventive_practices: [
      'Remove and destroy severely affected lower crop debris after harvest; avoid composting diseased vines.',
      'Use mulching and drip irrigation to reduce soil splash onto lower leaves.',
      'Stake plants and maintain spacing so foliage dries rapidly after morning dew.',
      'Rotate fields away from tomato and potato for 2–3 growing cycles.',
    ],
    when_to_seek_expert: [
      'When lesions move rapidly from lower leaves into the middle or upper canopy.',
      'Before selecting any crop protection inputs—consult a local Krishi Vigyan Kendra (KVK) or licensed agronomist for locally approved guidance.',
    ],
    source_reference: 'FAO & University Extension Plant Pathology Compendium (Solanaceae)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'tomato_late_blight',
    crop_id: 'tomato',
    crop_name: 'Tomato',
    disease_name: 'Late Blight',
    pathogen_type: 'Oomycete',
    pathogen_name: 'Phytophthora infestans',
    common_visible_symptoms: [
      'Irregular, pale green to dark water-soaked blotches on leaves, often starting at leaf tips or edges.',
      'Rapidly expanding dark brown or purplish-black necrotic patches without concentric target rings.',
      'In humid mornings, a faint white, downy/fuzzy spore growth may appear around lesion margins on leaf undersides.',
    ],
    general_causes: [
      'Wind-borne oomycete sporangia traveling from infected potato/tomato fields or surviving on infected tubers and volunteer plants.',
    ],
    environmental_risk_factors: [
      'Cool to moderate temperatures (12°C – 22°C) paired with high relative humidity (>85%), fog, or persistent rain.',
      'Dense, shaded canopies that remain wet overnight.',
    ],
    preventive_practices: [
      'Inspect fields closely during cool, overcast, or misty periods—late blight spreads very rapidly.',
      'Eliminate volunteer potato and tomato plants around field margins.',
      'Use resistant or tolerant tomato varieties recommended by regional agricultural universities.',
      'Avoid overhead irrigation in late afternoon or evening.',
    ],
    when_to_seek_expert: [
      'Immediately upon observing fast-spreading water-soaked blotches or dark stem lesions—prompt local agronomic confirmation is critical.',
    ],
    source_reference: 'CIP / ICAR Late Blight Management Reference',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'tomato_bacterial_spot',
    crop_id: 'tomato',
    crop_name: 'Tomato',
    disease_name: 'Bacterial Spot',
    pathogen_type: 'Bacterial',
    pathogen_name: 'Xanthomonas species (e.g., X. perforans, X. vesicatoria)',
    common_visible_symptoms: [
      'Numerous small (1–3 mm), dark brown to black, greasy or water-soaked specks across leaflets.',
      'Spots may coalesce into ragged dark blotches, sometimes causing leaf edges to scorch or drop.',
      'Unlike Early Blight, lesions lack distinct concentric rings and often appear angular between small veins.',
    ],
    general_causes: [
      'Seed-borne or transplant-borne bacteria spread quickly by wind-driven rain, overhead irrigation, or handling wet plants.',
    ],
    environmental_risk_factors: [
      'Warm, wet weather (25°C – 32°C) with frequent rainstorms and high humidity.',
      'Frequent pruning or harvesting while foliage is still damp.',
    ],
    preventive_practices: [
      'Start strictly with certified disease-free seed and inspected nursery seedlings.',
      'Avoid entering or pruning crop rows when leaves are wet from dew or rain.',
      'Sanitize stakes, trays, and tools between seasons and practice crop rotation.',
    ],
    when_to_seek_expert: [
      'Because fungal and bacterial specks can look very similar visually, ask a local agricultural laboratory or KVK officer to confirm before choosing management measures.',
    ],
    source_reference: 'University Extension Bacterial Diseases of Tomato Reference',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'tomato_leaf_mold',
    crop_id: 'tomato',
    crop_name: 'Tomato',
    disease_name: 'Leaf Mold',
    pathogen_type: 'Fungal',
    pathogen_name: 'Passalora fulva (formerly Fulvia fulva / Cladosporium fulvum)',
    common_visible_symptoms: [
      'Pale greenish-yellow irregular patches on the upper surface of older leaves.',
      'Olive-green to grayish-purple velvety mold growth directly opposite the yellow spots on the leaf underside.',
      'Severely affected leaves curl, dry out, and remain hanging or drop prematurely.',
    ],
    general_causes: [
      'Airborne fungal spores thriving in humid, poorly ventilated greenhouses, polyhouses, or densely planted open plots.',
    ],
    environmental_risk_factors: [
      'High relative humidity (above 85%) and moderate temperatures (20°C – 26°C).',
      'Limited air circulation inside protected cultivation structures.',
    ],
    preventive_practices: [
      'Improve ventilation in polyhouses and space plants generously to keep relative humidity below 80%.',
      'Water at soil level early in the day and remove congested lower foliage carefully.',
      'Select tomato hybrids carrying resistance genes against Leaf Mold where available.',
    ],
    when_to_seek_expert: [
      'When velvety underside patches spread across multiple greenhouse bays or threaten upper flowering foliage.',
    ],
    source_reference: 'Protected Cultivation Plant Health Reference (ICAR / FAO)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'potato_healthy',
    crop_id: 'potato',
    crop_name: 'Potato',
    disease_name: 'Healthy',
    pathogen_type: 'Healthy Baseline',
    pathogen_name: 'No pathogen detected',
    common_visible_symptoms: [
      'Lush, evenly colored green compound leaves with intact margins and upright stems.',
      'No dark concentric rings, water-soaked black edges, or mosaic mottling.',
    ],
    general_causes: [
      'Certified healthy seed tubers, well-aerated ridge soil, and balanced fertility.',
    ],
    environmental_risk_factors: [
      'Sudden foggy cold spells or standing water in furrows can quickly change field risk.',
    ],
    preventive_practices: [
      'Maintain clean ridges and monitor low-lying pockets weekly during cool weather.',
      'Keep records of emergence, canopy closure, and irrigation intervals.',
    ],
    when_to_seek_expert: [
      'If stunted growth, leaf rolling, or patchy wilting appears across rows.',
    ],
    source_reference: 'CPRI / ICAR Potato Agronomy Handbook (Baseline Morphology)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'potato_early_blight',
    crop_id: 'potato',
    crop_name: 'Potato',
    disease_name: 'Early Blight',
    pathogen_type: 'Fungal',
    pathogen_name: 'Alternaria solani',
    common_visible_symptoms: [
      'Small, dry dark-brown spots on older lower leaves that expand into angular lesions bounded by leaf veins.',
      'Distinct concentric rings inside spots giving a target-like appearance.',
      'Yellowing around lesions leading to gradual defoliation if unmanaged.',
    ],
    general_causes: [
      'Overwintering fungal spores in soil debris and infected plant remains, splashing onto lower foliage.',
    ],
    environmental_risk_factors: [
      'Warm days alternating with heavy night dew or intermittent showers.',
      'Nitrogen deficiency or plant stress during late tuber bulking.',
    ],
    preventive_practices: [
      'Maintain balanced crop nutrition and avoid drought stress during tuber development.',
      'Rotate potato with cereals or legumes for at least 2–3 years.',
      'Clear crop haulms and debris thoroughly after harvest.',
    ],
    when_to_seek_expert: [
      'If lesions rapidly climb above the lower third of the plant before tuber bulking completes.',
    ],
    source_reference: 'CPRI / FAO Potato Disease Field Identification Guide',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'potato_late_blight',
    crop_id: 'potato',
    crop_name: 'Potato',
    disease_name: 'Late Blight',
    pathogen_type: 'Oomycete',
    pathogen_name: 'Phytophthora infestans',
    common_visible_symptoms: [
      'Water-soaked dark green to purplish-black blotches on leaf tips, margins, or stems.',
      'Rapid browning and collapse of foliage, often accompanied by a faint white mildew ring on humid leaf undersides.',
      'Severe outbreaks produce a distinctive decaying foliage odor across the field.',
    ],
    general_causes: [
      'Infected seed tubers, nearby cull piles, or wind-carried sporangia arriving during cool wet weather.',
    ],
    environmental_risk_factors: [
      'Cool temperatures (10°C – 20°C), fog, prolonged dew, and humidity above 85–90%.',
    ],
    preventive_practices: [
      'Use certified blight-free seed tubers and tolerant regional cultivars.',
      'Earth up soil ridges firmly to protect tubers from spores washed down from foliage.',
      'Follow regional agricultural weather advisories for late blight surveillance.',
    ],
    when_to_seek_expert: [
      'Urgently contact your local agricultural extension office or KVK if dark water-soaked blight spreads across neighbouring ridges.',
    ],
    source_reference: 'ICAR-CPRI Late Blight Surveillance & Management Reference',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'bell_pepper_healthy',
    crop_id: 'bell_pepper',
    crop_name: 'Bell Pepper',
    disease_name: 'Healthy',
    pathogen_type: 'Healthy Baseline',
    pathogen_name: 'No pathogen detected',
    common_visible_symptoms: [
      'Smooth, glossy dark-green lance-shaped leaves with even coloration.',
      'No water-soaked specks, raised corky spots, or marginal yellowing.',
    ],
    general_causes: [
      'Clean nursery stock, mulched drip-irrigated beds, and stable growing temperatures.',
    ],
    environmental_risk_factors: [
      'Warm rainstorms, crowded spacing, or handling wet canopies can trigger bacterial issues.',
    ],
    preventive_practices: [
      'Inspect undersides of young shoots and older leaves regularly.',
      'Keep beds mulched and well-drained.',
    ],
    when_to_seek_expert: [
      'If flower drop, sudden wilting, or puckered leaf distortion occurs.',
    ],
    source_reference: 'IIHR / ICAR Capsicum Cultivation Reference (Baseline)',
    verification_status: 'Verified Agricultural Reference',
  },
  {
    id: 'bell_pepper_bacterial_spot',
    crop_id: 'bell_pepper',
    crop_name: 'Bell Pepper',
    disease_name: 'Bacterial Spot',
    pathogen_type: 'Bacterial',
    pathogen_name: 'Xanthomonas euvesicatoria (and related Xanthomonas spp.)',
    common_visible_symptoms: [
      'Small, water-soaked spots on leaf undersides that turn dark brown to black with slightly pale centers.',
      'Affected leaves often turn yellow and drop prematurely, exposing developing peppers to sunscald.',
      'Raised, rough scab-like specks can also develop on fruit skins in advanced cases.',
    ],
    general_causes: [
      'Contaminated seeds, infected nursery seedlings, or bacteria surviving on crop residue splashed by rain or irrigation.',
    ],
    environmental_risk_factors: [
      'Warm temperatures (24°C – 30°C), high humidity, driving rain, and overhead watering.',
    ],
    preventive_practices: [
      'Use certified disease-free seed and resistant sweet pepper hybrids where regionally recommended.',
      'Avoid overhead irrigation and avoid working in fields when leaves are wet.',
      'Rotate out of pepper and tomato plots for 2–3 seasons and sanitize nursery benches.',
    ],
    when_to_seek_expert: [
      'When leaf shedding accelerates or fruit spotting appears—consult a local horticulturist or KVK specialist for confirmed diagnosis.',
    ],
    source_reference: 'ICAR-IIHR & Extension Plant Pathology Guide (Capsicum)',
    verification_status: 'Verified Agricultural Reference',
  },
];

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
      'Currently powers structured visual symptom observation, image suitability checking, and preliminary next-step guidance while clearly communicating uncertainty.',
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
