import type { CropInfo } from '../../shared/types.ts';

export const ASSET_URLS = {
  heroFarmland: '/src/assets/images/hero_farmland_1796659691535.jpg',
  cropTomato: '/src/assets/images/crop_tomato_1796659691925.jpg',
  cropPotato: '/src/assets/images/crop_potato_1796659692094.jpg',
  cropPepper: '/src/assets/images/crop_pepper_1796659693288.jpg',
  sampleLeafScan: '/src/assets/images/sample_leaf_scan_1796659693296.jpg',
} as const;

export const SEED_CROPS: CropInfo[] = [
  // ==================== CEREALS ====================
  {
    id: 'rice',
    crop_name: 'Rice',
    localized_names: { gu: 'ડાંગર (ચોખા)', hi: 'धान (चावल)' },
    scientific_name: 'Oryza sativa',
    category: 'Cereals',
    image_url: '',
    description:
      'India’s primary staple cereal crop cultivated across irrigated plains, coastal deltas, and rainfed lowlands. Maintaining balanced nitrogen nutrition, clean bunds, and alternate wetting and drying helps reduce foliar blast and hopper outbreaks.',
    localized_summary: {
      gu: 'ડાંગર એ મુખ્ય ખરીફ અનાજ પાક છે. સંતુલિત પોષણ અને ખેતરમાં પાણીના યોગ્ય નિકાલથી કરમોડી અને જીવાણુજન્ય સુકારો અટકાવી શકાય છે.',
      hi: 'धान प्रमुख खरीफ अनाज फसल है। संतुलित पोषण और खेत में सही जल प्रबंधन से झोंका (ब्लास्ट) और जीवाणु झुलसा रोग का खतरा कम होता है।',
    },
    growing_season: 'Kharif (June – November); Rabi / Summer in assured irrigated tracts',
    growing_conditions: {
      temperature_c: '22°C – 32°C',
      sunlight: 'Full sun (6–8 hours daily, bright sunshine during grain filling)',
      humidity: '70% – 85% relative humidity',
      spacing: '20 × 15 cm for transplanted paddy (2–3 seedlings per hill)',
      rainfall: '1000 – 1500 mm well-distributed or assured irrigation',
    },
    climate_requirements:
      'Warm, humid tropical to subtropical climate with abundant sunshine during flowering and grain maturity.',
    watering_considerations: [
      'Maintain thin standing water (2–5 cm) during transplanting, active tillering, and panicle initiation.',
      'Practice Alternate Wetting and Drying (AWD) where feasible to strengthen roots and limit brown planthopper buildup.',
      'Drain fields 10–14 days before harvest to support uniform grain ripening.',
    ],
    soil_information: {
      type: 'Heavy clay loam to silty clay soils with strong water retention',
      ph_range: '5.5 – 6.8',
      drainage: 'Low percolation for puddled paddy, with bund drainage channels to prevent prolonged submergence',
      organic_matter: 'Green manuring (Dhaincha/Sunhemp) or well-rotted FYM incorporated during land preparation',
    },
    common_pests: [
      'Yellow Stem Borer (Scirpophaga incertulas)',
      'Brown Planthopper (Nilaparvata lugens)',
      'Rice Leaf Folder (Cnaphalocrocis medinalis)',
      'Gundhi Bug (Leptocorisa acuta)',
    ],
    visible_symptoms: [
      'Spindle-shaped gray-centered lesions with brown borders on leaves (Blast).',
      'Wavy yellowing progressing downward from leaf tips and margins (Bacterial Leaf Blight).',
      'Circular patches of drying plants in dense canopy pockets (Hopperburn).',
    ],
    preventive_care: [
      'Use certified, regionally recommended disease-tolerant paddy cultivars.',
      'Avoid excessive nitrogen top-dressing, which creates soft foliage vulnerable to blast and hoppers.',
      'Keep field bunds free of grassy weed hosts and leave narrow alleyways for airflow and scouting.',
    ],
    harvesting_information:
      'Harvest when 80%–85% of panicles turn golden straw-colored and grains feel firm (around 20%–22% grain moisture); thresh promptly and dry to ~13%–14% moisture for safe storage.',
    suitable_farming_conditions:
      'Levelled alluvial lowlands, canal-irrigated plains, and high-rainfall monsoon basins with puddling capability.',
    seasonal_considerations:
      'Humid cloudy spells with cool nights during Kharif tillering and panicle emergence require frequent scouting for Rice Blast and Sheath Blight.',
    reference_sources: [
      'ICAR-National Rice Research Institute (NRRI), Cuttack — Rice Production Guide',
      'KVK & State Agricultural University Kharif Agronomy Handbook',
    ],
    related_disease_ids: ['rice_blast', 'rice_bacterial_leaf_blight', 'rice_sheath_blight'],
    has_validated_disease_model: false,
  },
  {
    id: 'wheat',
    crop_name: 'Wheat',
    localized_names: { gu: 'ઘઉં', hi: 'गेहूँ' },
    scientific_name: 'Triticum aestivum',
    category: 'Cereals',
    image_url: '',
    description:
      'A major cool-season Rabi cereal crop grown widely across northern, central, and western India. Timely sowing, certified rust-resistant varieties, and well-timed crown-root irrigation protect yield and grain quality.',
    localized_summary: {
      gu: 'ઘઉં એ મુખ્ય રવિ અનાજ પાક છે. સમયસર વાવણી અને ગેરુ પ્રતિકારક પ્રમાણિત બિયારણથી પાક તંદુરસ્ત રહે છે.',
      hi: 'गेहूँ प्रमुख रबी अनाज फसल है। समय पर बुवाई और रतुआ-रोधी प्रमाणित बीजों के उपयोग से बेहतर उपज मिलती है।',
    },
    growing_season: 'Rabi (November – April)',
    growing_conditions: {
      temperature_c: '15°C – 22°C during vegetative growth; 20°C – 25°C at grain filling',
      sunlight: 'Full winter sunlight (6+ hours daily)',
      humidity: '50% – 65% relative humidity',
      spacing: '20 – 22.5 cm row-to-row line sowing',
      rainfall: '450 – 650 mm equivalent via winter rains and scheduled irrigation',
    },
    climate_requirements:
      'Cool, dry winter during tillering and heading, transitioning smoothly to warm sunny days during ripening; sudden terminal heat stress shrinks grain weight.',
    watering_considerations: [
      'Prioritize irrigation at critical growth stages—especially Crown Root Initiation (20–25 DAS), tillering, flowering, and milking.',
      'Avoid standing water in fields, particularly on heavy clay soils, to prevent root suffocation and lodging.',
      'Avoid late-season heavy irrigation during strong winds to minimize crop lodging.',
    ],
    soil_information: {
      type: 'Well-drained fertile loam to clay loam',
      ph_range: '6.5 – 7.5',
      drainage: 'Moderate to good surface drainage',
      organic_matter: 'Well-decomposed compost or crop residue mulching via zero-tillage sowing',
    },
    common_pests: [
      'Wheat Aphids (Sitobion avenae / Rhopalosiphum maidis)',
      'Termites (in lighter sandy-loam soils)',
      'Pink Stem Borer (Sesamia inferens)',
    ],
    visible_symptoms: [
      'Yellow-orange powdery pustules arranged in stripes or scattered spots on leaves (Rusts).',
      'Black powdery smut replacing entire wheat earheads at heading stage (Loose Smut).',
      'Sticky honeydew and curling flag leaves caused by aphid colonies.',
    ],
    preventive_care: [
      'Always sow regionally notified rust-resistant wheat varieties recommended by ICAR-IIWBR and state universities.',
      'Stick to the recommended mid-November sowing window to avoid late-season rust and terminal heat.',
      'Scout fields regularly from January onward for early yellow or brown rust foci.',
    ],
    harvesting_information:
      'Harvest when stalks turn fully golden-yellow and grains harden cleanly under thumbnail pressure (14%–16% moisture); dry thoroughly to 12% moisture before storage.',
    suitable_farming_conditions:
      'Irrigated Indo-Gangetic plains, central Malwa plateau, and Gujarat Rabi irrigated zones.',
    seasonal_considerations:
      'Cool, foggy winter weeks with heavy morning dew increase Stripe (Yellow) Rust vigilance across northern and western wheat belts.',
    reference_sources: [
      'ICAR-Indian Institute of Wheat and Barley Research (IIWBR), Karnal',
      'National Food Security Mission (NFSM) Wheat Crop Advisory',
    ],
    related_disease_ids: ['wheat_yellow_rust', 'wheat_brown_rust', 'wheat_loose_smut'],
    has_validated_disease_model: false,
  },
  {
    id: 'maize',
    crop_name: 'Maize',
    localized_names: { gu: 'મકાઈ', hi: 'मक्का' },
    scientific_name: 'Zea mays',
    category: 'Cereals',
    image_url: '',
    description:
      'A versatile C4 cereal crop cultivated for food, fodder, and industrial starch across Kharif, Rabi, and Spring seasons. Raised-bed planting and clean drainage protect maize from stalk rots and leaf blights.',
    localized_summary: {
      gu: 'મકાઈ ખરીફ અને રવિ બંને ઋતુમાં ઉગાડાતો બહુઉપયોગી પાક છે. પાણીના નિકાલ અને સમયસર નિરીક્ષણથી પાનનો સુકારો અટકે છે.',
      hi: 'मक्का खरीफ और रबी दोनों मौसम में उगाई जाने वाली बहुउपयोगी फसल है। जल निकासी और नियमित निगरानी से पत्ती झुलसा कम रहता है।',
    },
    growing_season: 'Kharif (June – October), Rabi (October – March), and Spring',
    growing_conditions: {
      temperature_c: '21°C – 30°C',
      sunlight: 'Full unobstructed sun (7–8 hours daily)',
      humidity: '55% – 75%',
      spacing: '60 × 20 cm on ridges or raised beds',
      rainfall: '500 – 800 mm well-distributed without waterlogging',
    },
    climate_requirements:
      'Warm, frost-free growing conditions with ample moisture during tasseling and silking.',
    watering_considerations: [
      'Knee-high, tasseling, silking, and grain-filling are critical moisture stages.',
      'Maize is highly sensitive to waterlogging—construct drainage furrows immediately during heavy monsoon spells.',
      'Use ridge-and-furrow irrigation to keep stalks well-aerated.',
    ],
    soil_information: {
      type: 'Deep, fertile, well-drained sandy loam to silty loam',
      ph_range: '6.0 – 7.5',
      drainage: 'Excellent drainage mandatory; standing water causes rapid yellowing and stalk rot',
      organic_matter: 'Apply well-rotted FYM before ridge preparation',
    },
    common_pests: [
      'Fall Armyworm (Spodoptera frugiperda)',
      'Spotted Stem Borer (Chilo partellus)',
      'Shoot Fly (Atherigona soccata)',
    ],
    visible_symptoms: [
      'Long cigar-shaped grayish-green to tan necrotic lesions along leaf blades (Turcicum Leaf Blight).',
      'Ragged window-pane feeding and sawdust-like frass inside central leaf whorls (Fall Armyworm).',
      'Softening, browning, and sudden lodging near lower stalk internodes (Stalk Rot).',
    ],
    preventive_care: [
      'Plant on ridges to prevent waterlogging and root stress.',
      'Scout young whorls weekly for Fall Armyworm egg masses and early feeding.',
      'Rotate maize with pulses or oilseeds and clear infected stubble after harvest.',
    ],
    harvesting_information:
      'For dry grain, harvest when cob husks turn dry papery brown and kernels develop a dark abscission layer ("black layer") at the base; dry cobs promptly to prevent storage molds.',
    suitable_farming_conditions:
      'Well-drained rainfed uplands and irrigated ridges across tropical and subtropical agricultural zones.',
    seasonal_considerations:
      'Cool humid Kharif valleys favor Turcicum Leaf Blight, whereas warm dry spells after heavy rain elevate Charcoal and Bacterial Stalk Rot pressure.',
    reference_sources: [
      'ICAR-Indian Institute of Maize Research (IIMR), Ludhiana',
      'KVK Integrated Crop Management Guide for Maize',
    ],
    related_disease_ids: ['maize_turcicum_leaf_blight', 'maize_maydis_leaf_blight'],
    has_validated_disease_model: false,
  },

  // ==================== PULSES ====================
  {
    id: 'chickpea',
    crop_name: 'Chickpea',
    localized_names: { gu: 'ચણા', hi: 'चना' },
    scientific_name: 'Cicer arietinum',
    category: 'Pulses',
    image_url: '',
    description:
      'India’s leading winter pulse crop valued for protein nutrition and biological nitrogen fixation. Proper drainage, wilt-tolerant cultivars, and careful pod-borer monitoring are the foundations of healthy chickpea fields.',
    localized_summary: {
      gu: 'ચણા એ મુખ્ય રવિ કઠોળ પાક છે જે જમીનમાં નાઇટ્રોજન વધારે છે. સુકારા પ્રતિકારક જાતો અને સારા નિકાલવાળી જમીન જરૂરી છે.',
      hi: 'चना प्रमुख रबी दलहनी फसल है जो मिट्टी की उर्वरता बढ़ाती है। उकठा-रोधी किस्में और हल्की सिंचाई स्वस्थ फसल के लिए आवश्यक हैं।',
    },
    growing_season: 'Rabi (October – March)',
    growing_conditions: {
      temperature_c: '15°C – 25°C (cool nights, clear sunny days)',
      sunlight: 'Full sun',
      humidity: 'Low to moderate (40% – 60%)',
      spacing: '30 × 10 cm in line sowing',
      rainfall: 'Residual soil moisture or 1–2 light supplemental irrigations',
    },
    climate_requirements:
      'Cool, dry winter weather without frost at flowering; prolonged winter rain or fog increases Ascochyta blight and Botrytis gray mold risk.',
    watering_considerations: [
      'Often grown on conserved monsoon moisture; over-irrigation promotes excessive vegetative growth and root rots.',
      'Where irrigation is needed, apply light water at pre-flowering and pod-development stages.',
      'Avoid watering during active flowering to prevent flower drop.',
    ],
    soil_information: {
      type: 'Well-drained sandy loam to medium black clay loam',
      ph_range: '6.0 – 8.0',
      drainage: 'Good drainage essential; chickpea roots cannot tolerate waterlogging or salinity',
      organic_matter: 'Moderate compost and Rhizobium seed inoculation recommended by agricultural extensions',
    },
    common_pests: [
      'Gram Pod Borer (Helicoverpa armigera)',
      'Cutworm (Agrotis ipsilon)',
      'Pulse Beetle (in stored grain)',
    ],
    visible_symptoms: [
      'Sudden drooping of petioles and yellowing of entire plants with dark internal stem discoloration (Fusarium Wilt).',
      'Circular tan spots with dark margins and concentric pycnidia rings on leaves and pods (Ascochyta Blight).',
      'Circular bore holes chewed into green pods by caterpillars (Pod Borer).',
    ],
    preventive_care: [
      'Use certified Fusarium-wilt-resistant chickpea varieties suited to your zone.',
      'Practice 3-year crop rotation with cereals like wheat, sorghum, or pearl millet.',
      'Install pheromone traps and bird perches early to monitor Gram Pod Borer activity.',
    ],
    harvesting_information:
      'Harvest when plants dry to light brown and pods rattle cleanly when shaken; thresh gently and sun-dry seeds to ~9%–10% moisture before airtight storage.',
    suitable_farming_conditions:
      'Rainfed conserved-moisture black cotton soils and lightly irrigated Rabi loams in central and western India.',
    seasonal_considerations:
      'Unseasonal winter showers and cloudy cool mornings require immediate inspection for Ascochyta Blight.',
    reference_sources: [
      'ICAR-Indian Institute of Pulses Research (IIPR), Kanpur',
      'ICRISAT & KVK Chickpea Production Manual',
    ],
    related_disease_ids: ['chickpea_fusarium_wilt', 'chickpea_ascochyta_blight'],
    has_validated_disease_model: false,
  },
  {
    id: 'pigeon_pea',
    crop_name: 'Pigeon Pea',
    localized_names: { gu: 'તુવેર', hi: 'अरहर (तूर)' },
    scientific_name: 'Cajanus cajan',
    category: 'Pulses',
    image_url: '',
    description:
      'A deep-rooted drought-tolerant Kharif pulse crop widely intercropped with cotton, groundnut, or millets. Ridge planting and clean drainage protect roots from Phytophthora blight and wilt.',
    localized_summary: {
      gu: 'તુવેર એ ઊંડા મૂળ ધરાવતો દુષ્કાળ સહનશીલ ખરીફ કઠોળ પાક છે. પાળા પર વાવણીથી મૂળનો સડો અને સુકારો ઘટાડી શકાય છે.',
      hi: 'अरहर गहरी जड़ों वाली सूखा-सहनशील खरीफ दलहनी फसल है। मेड़ पर बुवाई और उचित जल निकासी से उकठा रोग से बचाव होता है।',
    },
    growing_season: 'Kharif (June – January depending on early/medium/late duration)',
    growing_conditions: {
      temperature_c: '20°C – 35°C',
      sunlight: 'Full sun',
      humidity: 'Moderate; sensitive to stagnant monsoon humidity',
      spacing: '60–90 × 20–30 cm depending on cultivar duration',
      rainfall: '600 – 1000 mm with clear drainage',
    },
    climate_requirements:
      'Warm tropical/subtropical climate during vegetative growth and bright dry weather during flowering and pod maturation; frost sensitive.',
    watering_considerations: [
      'Primarily rainfed; provide life-saving irrigation at branching and pod-filling during prolonged dry spells.',
      'Prevent water stagnation during heavy monsoon showers by planting on ridges or broad beds.',
    ],
    soil_information: {
      type: 'Deep well-drained loamy to medium black soils',
      ph_range: '6.5 – 7.5',
      drainage: 'Crucial—stagnant water quickly triggers Phytophthora stem blight',
      organic_matter: 'Incorporate farmyard manure before monsoon onset',
    },
    common_pests: [
      'Pod Borer (Helicoverpa armigera)',
      'Pod Fly (Melanagromyza obtusa)',
      'Spotted Pod Borer (Maruca vitrata)',
      'Eriophyid Mite (vector of Sterility Mosaic)',
    ],
    visible_symptoms: [
      'Gradual yellowing, wilting, and dark purple-brown bands along the main stem (Fusarium Wilt).',
      'Bushy pale-green mosaic-mottled leaves with no flower or pod set (Sterility Mosaic Disease).',
      'Webbed flowers and perforated pods during fruiting.',
    ],
    preventive_care: [
      'Select varieties carrying dual resistance to Fusarium Wilt and Sterility Mosaic.',
      'Intercrop with sorghum or maize and practice multi-year rotation away from pigeon pea.',
      'Remove volunteer perennial pigeon pea plants before sowing to break mite-borne mosaic cycles.',
    ],
    harvesting_information:
      'Harvest when 75%–80% of pods turn dry brown and seeds harden inside; sun-dry cut branches on clean threshing floors before threshing.',
    suitable_farming_conditions:
      'Rainfed uplands, black soils with ridge drainage, and intercropping belts across Gujarat, Maharashtra, Madhya Pradesh, and Uttar Pradesh.',
    seasonal_considerations:
      'Continuous monsoon downpours raise stem blight risk, while warm dry flowering windows increase pod-borer scouting urgency.',
    reference_sources: [
      'ICAR-Indian Institute of Pulses Research (IIPR), Kanpur',
      'State Agricultural University Pulse Agronomy Bulletin',
    ],
    related_disease_ids: ['pigeon_pea_fusarium_wilt', 'pigeon_pea_sterility_mosaic'],
    has_validated_disease_model: false,
  },
  {
    id: 'green_gram',
    crop_name: 'Green Gram',
    localized_names: { gu: 'મગ', hi: 'मूँग' },
    scientific_name: 'Vigna radiata',
    category: 'Pulses',
    image_url: '',
    description:
      'A fast-maturing (60–70 day) short-duration pulse crop suited for Kharif, Summer, and rice-fallow rotations. Managing whitefly vectors early is key to preventing Yellow Mosaic Virus.',
    localized_summary: {
      gu: 'મગ એ ૬૦-૭૦ દિવસમાં તૈયાર થતો ટૂંકા ગાળાનો કઠોળ પાક છે. સફેદ માખી અને પીળિયા રોગ સામે પ્રતિકારક જાતો પસંદ કરવી જોઈએ.',
      hi: 'मूँग 60–70 दिनों में तैयार होने वाली अल्पकालिक दलहनी फसल है। पीला मोज़ेक रोग से बचाव हेतु रोग-रोधी किस्में और सफेद मक्खी निगरानी जरूरी है।',
    },
    growing_season: 'Kharif (June – September) and Summer (March – May)',
    growing_conditions: {
      temperature_c: '25°C – 35°C',
      sunlight: 'Full sun',
      humidity: 'Moderate (50% – 70%)',
      spacing: '30 × 10 cm line sowing',
      rainfall: '350 – 650 mm or 3–4 light summer irrigations',
    },
    climate_requirements:
      'Warm tropical weather with bright sunshine; excessive rain at maturity causes pod sprouting and fungal spotting.',
    watering_considerations: [
      'Kharif crops usually rely on rain; Summer crops need irrigation every 10–12 days, especially at flowering and pod filling.',
      'Stop irrigation once pods begin turning dark brown to avoid uneven maturity.',
    ],
    soil_information: {
      type: 'Well-drained loamy to sandy loam soils',
      ph_range: '6.5 – 7.5',
      drainage: 'Good surface drainage required',
      organic_matter: 'Light compost and Rhizobium / PSB biofertilizers as advised by local KVKs',
    },
    common_pests: [
      'Whitefly (Bemisia tabaci — virus vector)',
      'Thrips (Megalurothrips distalis)',
      'Spotted Pod Borer (Maruca vitrata)',
    ],
    visible_symptoms: [
      'Bright yellow-green mosaic mottling across young leaves that later turn completely yellow (Yellow Mosaic Disease).',
      'White floury powdery patches covering upper leaf surfaces and stems (Powdery Mildew).',
      'Curling flower buds and shriveled pods.',
    ],
    preventive_care: [
      'Grow YMV-tolerant certified cultivars recommended for your season.',
      'Rogue out early yellow-mosaic-infected seedlings promptly to slow whitefly spread.',
      'Use yellow sticky traps along field borders to monitor whitefly flights.',
    ],
    harvesting_information:
      'Pick mature black/dark-brown pods in 1–2 pickings (or harvest whole plants when ~80% pods mature) before shattering occurs in hot afternoon sun.',
    suitable_farming_conditions:
      'Well-drained summer irrigated plots, Kharif rainfed loams, and spring cereal-pulse rotation windows.',
    seasonal_considerations:
      'Warm, humid late Kharif evenings accelerate Powdery Mildew, while warm dry early stages elevate whitefly-borne YMV pressure.',
    reference_sources: [
      'ICAR-Indian Institute of Pulses Research (IIPR), Kanpur',
      'KVK Summer & Kharif Moong Cultivation Guide',
    ],
    related_disease_ids: ['green_gram_yellow_mosaic', 'green_gram_powdery_mildew'],
    has_validated_disease_model: false,
  },

  // ==================== VEGETABLES ====================
  {
    id: 'tomato',
    crop_name: 'Tomato',
    localized_names: { gu: 'ટામેટા', hi: 'टमाटर' },
    scientific_name: 'Solanum lycopersicum',
    category: 'Vegetables',
    image_url: ASSET_URLS.cropTomato,
    description:
      'A high-value warm-season Solanaceous vegetable widely cultivated across Indian and global smallholder farms. Tomato foliage is sensitive to foliar humidity, splash-borne fungal spores, and bacterial pathogens, making routine lower-canopy inspection essential.',
    localized_summary: {
      gu: 'ટામેટા એ મહત્વનો શાકભાજી પાક છે. ટપક સિંચાઈ, મલ્ચિંગ અને નીચેના પાંદડાની નિયમિત તપાસથી આગોતરા અને પાછોતરા સુકારા સામે રક્ષણ મળે છે.',
      hi: 'टमाटर प्रमुख सब्जी फसल है। ड्रिप सिंचाई, मल्चिंग और निचली पत्तियों की नियमित जांच से झुलसा व जीवाणु धब्बा रोग का जोखिम कम होता है।',
    },
    growing_season: 'Kharif, Rabi, and Summer (region-dependent nursery transplanting)',
    growing_conditions: {
      temperature_c: '21°C – 28°C (day) / 15°C – 20°C (night)',
      sunlight: 'Full sun (6–8 hours daily)',
      humidity: '50% – 70% relative humidity; avoid stagnant wet canopies',
      spacing: '45–60 cm between plants; 75–90 cm between rows with staking',
      rainfall: 'Moderate; requires raised beds and staking during rainy seasons',
    },
    climate_requirements:
      'Warm, frost-free climate; temperatures above 35°C or below 12°C reduce pollen viability and fruit set.',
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
    common_pests: [
      'Tomato Fruit Borer (Helicoverpa armigera)',
      'Whitefly (Bemisia tabaci)',
      'Serpentine Leaf Miner (Liriomyza trifolii)',
      'South American Tomato Pinworm (Tuta absoluta)',
    ],
    visible_symptoms: [
      'Dark brown concentric "target-board" spots on lower older leaves (Early Blight).',
      'Fast-spreading water-soaked dark blotches with faint white underside growth in cool wet weather (Late Blight).',
      'Small dark greasy specks across leaflets and fruit (Bacterial Spot).',
    ],
    preventive_care: [
      'Rotate away from Solanaceous crops (tomato, potato, brinjal, pepper) for at least 2–3 seasons.',
      'Stake plants and prune lower senescing leaves touching soil to improve airflow.',
      'Use certified disease-free seedlings and sanitize pruning shears between rows.',
      'Inspect leaf undersides weekly during humid or cloudy weather.',
    ],
    harvesting_information:
      'Harvest at breaker-to-pink stage for distant markets or full red maturity for local sales; pick gently with clean hands in cool morning hours to avoid bruising.',
    suitable_farming_conditions:
      'Raised drip-irrigated beds with bamboo/wire staking in open fields or ventilated polyhouses.',
    seasonal_considerations:
      'In Gujarat and western India, monsoon rains elevate bacterial spot and blight pressure, while cool winter dews favor late blight and leaf mold in polyhouses.',
    reference_sources: [
      'ICAR-Indian Institute of Vegetable Research (IIVR), Varanasi',
      'FAO & University Extension Solanaceous Crop Health Guide',
    ],
    related_disease_ids: [
      'tomato_healthy',
      'tomato_early_blight',
      'tomato_late_blight',
      'tomato_bacterial_spot',
      'tomato_leaf_mold',
    ],
    has_validated_disease_model: false,
  },
  {
    id: 'potato',
    crop_name: 'Potato',
    localized_names: { gu: 'બટાકા', hi: 'आलू' },
    scientific_name: 'Solanum tuberosum',
    category: 'Vegetables',
    image_url: ASSET_URLS.cropPotato,
    description:
      'A staple tuber crop grown extensively during cool Rabi seasons. Vigorous green foliage fuels tuber bulking; unchecked blight infections can rapidly defoliate a field within days if cool, misty conditions persist.',
    localized_summary: {
      gu: 'બટાકા એ શિયાળુ રવિ કંદ પાક છે. પ્રમાણિત રોગમુક્ત બિયારણ અને ધુમ્મસવાળા હવામાનમાં પાછોતરા સુકારાની દેખરેખ અત્યંત જરૂરી છે.',
      hi: 'आलू प्रमुख शीतकालीन कंद फसल है। प्रमाणित बीज कंद और कोहरे वाले मौसम में पछेती झुलसा की निगरानी पैदावार सुरक्षित रखती है।',
    },
    growing_season: 'Rabi (October – February in plains); Summer in hills',
    growing_conditions: {
      temperature_c: '15°C – 24°C optimal foliage and tuber bulking range',
      sunlight: 'Full sun (6+ hours daily)',
      humidity: 'Moderate humidity; prolonged leaf wetness (>10 hours) raises blight risk',
      spacing: '20–25 cm within ridges; 55–65 cm between ridges',
      rainfall: '500 – 700 mm via light scheduled furrow or drip irrigation',
    },
    climate_requirements:
      'Cool night temperatures (12°C–18°C) favor tuberization; frost damages exposed haulms while fog accelerates late blight.',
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
    common_pests: [
      'Potato Aphids (Myzus persicae — virus vector)',
      'Potato Tuber Moth (Phthorimaea operculella)',
      'Cutworms and White Grubs',
    ],
    visible_symptoms: [
      'Concentric brown spots bounded by leaf veins on older lower foliage (Early Blight).',
      'Water-soaked purplish-black leaf tip blotches with white mildew edges during fog (Late Blight).',
      'Leaf rolling or mosaic mottling linked to aphid-borne viruses.',
    ],
    preventive_care: [
      'Plant certified disease-free seed tubers from trusted agricultural agencies.',
      'Earth up ridges cleanly so developing tubers remain shielded from sunlight and washed-down spores.',
      'Destroy volunteer potato plants and cull piles near field borders before the new season.',
      'Scout low-lying, dew-retaining field pockets first every morning during foggy spells.',
    ],
    harvesting_information:
      'Cut haulms (dehaulming) 10–12 days before digging once tubers reach marketable size so skins toughen; lift gently on dry days and cure in cool shade before grading.',
    suitable_farming_conditions:
      'Friable alluvial plains and sandy-loam river basins with cool winter nights and assured irrigation.',
    seasonal_considerations:
      'Cool winter nights (10°C–18°C) paired with morning fog or unseasonal drizzle represent peak late blight surveillance periods.',
    reference_sources: [
      'ICAR-Central Potato Research Institute (CPRI), Shimla',
      'FAO Potato Disease Field Identification Guide',
    ],
    related_disease_ids: ['potato_healthy', 'potato_early_blight', 'potato_late_blight'],
    has_validated_disease_model: false,
  },
  {
    id: 'bell_pepper',
    crop_name: 'Bell Pepper',
    localized_names: { gu: 'શિમલા મરચા', hi: 'शिमला मिर्च' },
    scientific_name: 'Capsicum annuum',
    category: 'Vegetables',
    image_url: ASSET_URLS.cropPepper,
    description:
      'A warm-season sweet pepper grown both in open fields and protected shade-net/polyhouse structures. Bacterial leaf spot and environmental stress are leading causes of premature leaf drop and sunscald on exposed fruit.',
    localized_summary: {
      gu: 'શિમલા મરચા ખુલ્લા ખેતર અને નેટહાઉસમાં ઉગાડાતો મૂલ્યવાન પાક છે. ટપક પિયત અને મલ્ચિંગથી જીવાણુજન્ય ડાઘા ઘટે છે.',
      hi: 'शिमला मिर्च खुले खेत और पॉलीहाउस दोनों में उगाई जाने वाली मूल्यवान फसल है। ड्रिप सिंचाई और मल्चिंग से पत्ती धब्बा रोग कम होता है।',
    },
    growing_season: 'Rabi / Autumn-Winter in plains; Year-round in protected polyhouses',
    growing_conditions: {
      temperature_c: '20°C – 29°C (day) / 16°C – 21°C (night)',
      sunlight: 'Full sun in open fields; 35%–50% shade nets in peak summer heat',
      humidity: '55% – 70%; avoid warm, rain-splashed dense canopies',
      spacing: '45 cm between plants; 60–75 cm between rows',
      rainfall: 'Moderate; requires raised mulched beds to prevent soil splash',
    },
    climate_requirements:
      'Mild, warm climate without extreme heat (>34°C causes blossom drop) or cold frost.',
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
    common_pests: [
      'Thrips (Scirtothrips dorsalis)',
      'Yellow Mites (Polyphagotarsonemus latus)',
      'Aphids and Fruit Borers',
    ],
    visible_symptoms: [
      'Water-soaked small dark spots turning necrotic with yellow leaf drop (Bacterial Spot).',
      'Upward or downward leaf curling caused by thrips and mites.',
      'Sunscald papery white patches on fruit exposed by defoliation.',
    ],
    preventive_care: [
      'Source certified pathogen-free seed or nursery plugs and inspect transplants prior to planting.',
      'Mulch beds to block soil-to-leaf splash during rain events.',
      'Practice 2–3 year rotation with non-Solanaceous crops like maize, legumes, or brassicas.',
    ],
    harvesting_information:
      'Harvest firm, glossy full-sized green fruits (or allow full red/yellow color development in polyhouses) by clipping stalks cleanly with secateurs.',
    suitable_farming_conditions:
      'Drip-irrigated mulched raised beds in mild open fields or insect-screened polyhouses.',
    seasonal_considerations:
      'Warm, humid pre-monsoon and monsoon spells accelerate bacterial spot spread; clean nursery stock provides the strongest early defense.',
    reference_sources: [
      'ICAR-Indian Institute of Horticultural Research (IIHR), Bengaluru',
      'Extension Plant Pathology Guide for Capsicum',
    ],
    related_disease_ids: ['bell_pepper_healthy', 'bell_pepper_bacterial_spot'],
    has_validated_disease_model: false,
  },
  {
    id: 'brinjal',
    crop_name: 'Brinjal',
    localized_names: { gu: 'રીંગણ', hi: 'बैंगन' },
    scientific_name: 'Solanum melongena',
    category: 'Vegetables',
    image_url: '',
    description:
      'A hardy, high-yielding Solanaceous vegetable grown year-round across India. Crop rotation, bacterial wilt resistance, and shoot-and-fruit borer sanitation are essential for sustained harvests.',
    localized_summary: {
      gu: 'રીંગણ વર્ષભર ઉગાડાતો લોકપ્રિય શાકભાજી પાક છે. પાક ફેરબદલી અને રોગમુક્ત ધરૂવાડિયાથી સુકારો અને નાના પાનનો રોગ અટકે છે.',
      hi: 'बैंगन वर्षभर उगाई जाने वाली प्रमुख सब्जी है। फसल चक्र और स्वस्थ नर्सरी से उकठा तथा छोटी पत्ती रोग को नियंत्रित किया जा सकता है।',
    },
    growing_season: 'Kharif, Rabi, and Summer (transplanted in 3 regional cycles)',
    growing_conditions: {
      temperature_c: '22°C – 32°C',
      sunlight: 'Full sun (6–8 hours daily)',
      humidity: '55% – 75%',
      spacing: '60–75 × 60 cm depending on hybrid canopy spread',
      rainfall: 'Moderate; requires raised beds in monsoon',
    },
    climate_requirements:
      'Warm, long frost-free growing season; cold winter nights slow fruit sizing and increase flower drop.',
    watering_considerations: [
      'Irrigate steadily every 4–7 days in dry weather using furrow or drip systems.',
      'Avoid standing water around the stem collar, which encourages root and bacterial wilts.',
    ],
    soil_information: {
      type: 'Deep, fertile silt loam or clay loam',
      ph_range: '5.8 – 6.8',
      drainage: 'Well-drained beds; avoid poorly drained fields with prior Solanaceous wilt history',
      organic_matter: 'Generous well-rotted FYM incorporated during bed preparation',
    },
    common_pests: [
      'Brinjal Shoot and Fruit Borer (Leucinodes orbonalis)',
      'Jassids / Leafhoppers (vector of Little Leaf phytoplasma)',
      'Epilachna Beetle and Red Spider Mites',
    ],
    visible_symptoms: [
      'Sudden green wilting of whole plants without prior leaf yellowing (Bacterial Wilt).',
      'Tiny clustered pale-green leaves giving a bushy "witches-broom" look with no fruit set (Little Leaf).',
      'Drooping tender shoots and bored holes in fruits (Shoot & Fruit Borer).',
    ],
    preventive_care: [
      'Raise seedlings on solarized raised nursery beds covered with fine insect-proof nets.',
      'Clip and bury wilted shoot tips early to suppress Shoot and Fruit Borer populations.',
      'Rogue out Little Leaf-infected plants immediately and rotate away from Solanaceae for 2–3 years.',
    ],
    harvesting_information:
      'Harvest tender, glossy fruits with bright green calyxes before seeds harden inside; pick every 3–5 days with clean shears.',
    suitable_farming_conditions:
      'Warm fertile plains with drip or furrow irrigation and clean non-Solanaceous crop rotations.',
    seasonal_considerations:
      'Warm humid monsoon months elevate bacterial wilt and Phomopsis blight, while dry warm spells increase leafhopper and mite scouting needs.',
    reference_sources: [
      'ICAR-Indian Institute of Vegetable Research (IIVR), Varanasi',
      'KVK Brinjal Integrated Crop & Pest Management Manual',
    ],
    related_disease_ids: ['brinjal_bacterial_wilt', 'brinjal_little_leaf', 'brinjal_phomopsis_blight'],
    has_validated_disease_model: false,
  },
  {
    id: 'chilli',
    crop_name: 'Chilli',
    localized_names: { gu: 'મરચા', hi: 'मिर्च' },
    scientific_name: 'Capsicum annuum',
    category: 'Vegetables',
    image_url: '',
    description:
      'A major spice and vegetable crop grown across Gujarat, Andhra Pradesh, Maharashtra, and Karnataka. Controlling sucking vectors (thrips, mites, whiteflies) and humid fruit-rot splash is central to chilli health.',
    localized_summary: {
      gu: 'મરચા એ મહત્વનો મસાલા અને શાકભાજી પાક છે. કોકડવા અને ફળના સડાથી બચવા તંદુરસ્ત ધરૂ અને સમયસર નિરીક્ષણ જરૂરી છે.',
      hi: 'मिर्च प्रमुख मसाला और सब्जी फसल है। पर्ण कुंचन (लीफ कर्ल) और फल सड़न से बचाव हेतु स्वस्थ पौध व कीट निगरानी आवश्यक है।',
    },
    growing_season: 'Kharif (June – October), Rabi (October – March), and Summer',
    growing_conditions: {
      temperature_c: '20°C – 30°C',
      sunlight: 'Full sun',
      humidity: '55% – 70%',
      spacing: '60 × 45 cm on raised beds',
      rainfall: '600 – 1000 mm with clean bed drainage',
    },
    climate_requirements:
      'Warm humid climate during vegetative growth and dry warm weather during fruit ripening and drying.',
    watering_considerations: [
      'Maintain uniform moisture through drip irrigation; moisture stress triggers flower drop.',
      'Never flood beds—wet root zones rapidly predispose chilli to collar rot and wilt.',
    ],
    soil_information: {
      type: 'Well-drained fertile sandy loam to black loam',
      ph_range: '6.0 – 7.0',
      drainage: 'High drainage essential on raised beds',
      organic_matter: 'Well-decomposed FYM and neem cake blended into beds where advised locally',
    },
    common_pests: [
      'Chilli Thrips (Scirtothrips dorsalis — upward leaf curl)',
      'Yellow Mites (Polyphagotarsonemus latus — downward curl)',
      'Whitefly (vector of Chilli Leaf Curl Virus)',
      'Fruit Borers (Spodoptera / Helicoverpa)',
    ],
    visible_symptoms: [
      'Severe leaf curling, puckering, vein clearing, and stunted bushy shoots (Chilli Leaf Curl Complex).',
      'Sunken dark circular spots with concentric spore rings on ripe pods and twig dieback (Anthracnose / Fruit Rot).',
      'White powdery patches on lower leaf surfaces causing defoliation (Powdery Mildew).',
    ],
    preventive_care: [
      'Protect nursery beds with 40-mesh insect nets so transplants start virus-free.',
      'Plant 2 border rows of tall maize or sorghum around chilli plots to slow incoming whiteflies and thrips.',
      'Remove anthracnose-spotted fruits during picking so spores do not spread in humid weather.',
    ],
    harvesting_information:
      'Pick green chillies once pods are full-sized and crisp; for dry red chilli, harvest fully red pods and dry cleanly on elevated tarpaulins to prevent aflatoxin molds.',
    suitable_farming_conditions:
      'Well-drained warm plains with drip irrigation, mulch cover, and insect-screened nurseries.',
    seasonal_considerations:
      'Humid post-monsoon spells drive Anthracnose fruit rot and Powdery Mildew, while warm dry stretches trigger rapid thrips/mite curl.',
    reference_sources: [
      'ICAR-Indian Institute of Spices Research (IISR) & IIHR Chilli Guide',
      'State Agricultural University Chilli Disease Management Bulletin',
    ],
    related_disease_ids: ['chilli_leaf_curl', 'chilli_anthracnose'],
    has_validated_disease_model: false,
  },
  {
    id: 'okra',
    crop_name: 'Okra',
    localized_names: { gu: 'ભીંડા', hi: 'भिंडी' },
    scientific_name: 'Abelmoschus esculentus',
    category: 'Vegetables',
    image_url: '',
    description:
      'A fast-growing warm-season vegetable prized for steady multi-week harvests. Selecting Yellow Vein Mosaic-tolerant hybrids and maintaining clean weed-free borders keeps foliage productive.',
    localized_summary: {
      gu: 'ભીંડા ગરમ હવામાનનો ઝડપથી ઉત્પાદન આપતો શાકભાજી પાક છે. પીળી નસના રોગ (YVMV) સામે સહનશીલ બિયારણ પસંદ કરવું જરૂરી છે.',
      hi: 'भिंडी गर्म मौसम की तेजी से फलने वाली सब्जी है। पीला शिरा मोज़ेक (YVMV) सहनशील किस्मों का चयन स्वस्थ फसल की कुंजी है।',
    },
    growing_season: 'Kharif (June – September) and Spring-Summer (February – May)',
    growing_conditions: {
      temperature_c: '24°C – 34°C',
      sunlight: 'Full sun',
      humidity: '55% – 75%',
      spacing: '45 × 30 cm (Kharif) or 30 × 20 cm (Summer)',
      rainfall: 'Moderate; requires ridge drainage in monsoon',
    },
    climate_requirements:
      'Warm, sunny tropical/subtropical climate; germination drops sharply below 20°C.',
    watering_considerations: [
      'Irrigate every 4–6 days during hot summer months to keep pods tender and non-fibrous.',
      'Ensure furrow drainage during monsoon rains to prevent root stress.',
    ],
    soil_information: {
      type: 'Well-drained loose sandy loam to medium loam',
      ph_range: '6.0 – 7.5',
      drainage: 'Good surface drainage required',
      organic_matter: 'Well-rotted compost incorporated ahead of sowing',
    },
    common_pests: [
      'Shoot and Fruit Borer (Earias vittella)',
      'Whitefly (Bemisia tabaci — YVMV vector)',
      'Leafhopper / Jassid (Amrasca biguttula)',
    ],
    visible_symptoms: [
      'Interwoven bright yellow network of veins with dwarfed, pale-yellow hardened pods (Yellow Vein Mosaic Virus).',
      'White powdery talcum-like coating on both leaf surfaces (Powdery Mildew).',
      'Cupped leaf margins with browning edges from jassid feeding.',
    ],
    preventive_care: [
      'Sow certified YVMV-tolerant okra varieties recommended for your region.',
      'Uproot and destroy early virus-showing plants immediately to curb whitefly spread.',
      'Clear malvaceous weeds around field bunds before sowing.',
    ],
    harvesting_information:
      'Pick tender pods (7–10 cm long) every alternate day when tips snap cleanly; delayed picking toughens pods and reduces new flowering.',
    suitable_farming_conditions:
      'Sunny warm loams with steady irrigation and regular alternate-day harvest labor.',
    seasonal_considerations:
      'Warm humid Kharif weather favors YVMV whiteflies, while cooler autumn nights promote Powdery Mildew on older canopies.',
    reference_sources: [
      'ICAR-Indian Institute of Vegetable Research (IIVR), Varanasi',
      'KVK Okra Production & YVMV Management Advisory',
    ],
    related_disease_ids: ['okra_yellow_vein_mosaic', 'okra_powdery_mildew'],
    has_validated_disease_model: false,
  },
  {
    id: 'onion',
    crop_name: 'Onion',
    localized_names: { gu: 'ડુંગળી', hi: 'प्याज' },
    scientific_name: 'Allium cepa',
    category: 'Vegetables',
    image_url: '',
    description:
      'A high-demand bulb crop cultivated across Kharif, Late Kharif (Rangda), and Rabi storage seasons. Narrow-bed drainage, thrips management, and proper bulb curing minimize field blights and storage rots.',
    localized_summary: {
      gu: 'ડુંગળી એ મહત્વનો કંદ પાક છે. યોગ્ય નિકાલ, થ્રિપ્સ નિયંત્રણ અને જાંબલી ડાઘાની વહેલી ઓળખથી ગુણવત્તાયુક્ત ઉત્પાદન મળે છે.',
      hi: 'प्याज महत्वपूर्ण कंद फसल है। जल निकासी, थ्रिप्स प्रबंधन और बैंगनी धब्बा रोग की समय पर पहचान से भंडारण क्षमता बढ़ती है।',
    },
    growing_season: 'Kharif (June – October), Late Kharif (Sept – Jan), and Rabi (Nov – April)',
    growing_conditions: {
      temperature_c: '15°C – 25°C vegetative growth; 25°C – 30°C during bulb maturation',
      sunlight: 'Full sun',
      humidity: '55% – 70%; prolonged fog/humidity drives foliar blights',
      spacing: '15 × 10 cm on flat or raised beds',
      rainfall: 'Moderate; Kharif crops require raised beds with drainage channels',
    },
    climate_requirements:
      'Mild cool weather during early leaf development followed by warm, dry sunny days for firm bulb sizing and neck drying.',
    watering_considerations: [
      'Shallow fibrous roots require frequent, light irrigations (drip or micro-sprinkler/furrow).',
      'Withhold irrigation 10–15 days prior to harvest so necks seal cleanly and storage life improves.',
    ],
    soil_information: {
      type: 'Friable sandy loam to silt loam free of clods and standing water',
      ph_range: '6.0 – 7.2',
      drainage: 'Essential—waterlogging rapidly triggers basal rot and purple blotch',
      organic_matter: 'Well-decomposed FYM applied 3 weeks before transplanting',
    },
    common_pests: [
      'Onion Thrips (Thrips tabaci — silvery leaf streaks that open entry for Purple Blotch)',
      'Onion Maggot and Cutworms',
    ],
    visible_symptoms: [
      'Small sunken whitish specks expanding into purplish-brown oval lesions with yellow halos (Purple Blotch).',
      'Yellowish-tan irregular water-soaked streaks drying from leaf tips downward (Stemphylium Blight).',
      'Silvery-white rasp streaks and twisting leaf blades from thrips feeding.',
    ],
    preventive_care: [
      'Plant on raised broad beds (BBF) with drip lines during Kharif and Late Kharif.',
      'Rotate away from onion and garlic for 2–3 years to reduce soil-borne spores.',
      'Monitor thrips early—thrips scars serve as direct entry wounds for Purple Blotch.',
    ],
    harvesting_information:
      'Harvest Rabi bulbs when 50%–75% of tops naturally fall over ("neck fall"); cure bulbs in shaded windrows for 3–5 days before trimming necks 2 cm above the bulb.',
    suitable_farming_conditions:
      'Friable loamy belts in Maharashtra, Gujarat, Madhya Pradesh, and Karnataka with dry curing windows.',
    seasonal_considerations:
      'Heavy dew, fog, and unseasonal showers during Late Kharif and Rabi bulb bulking require close inspection for Purple Blotch and Stemphylium Blight.',
    reference_sources: [
      'ICAR-Directorate of Onion and Garlic Research (DOGR), Pune',
      'National Horticultural Research and Development Foundation (NHRDF)',
    ],
    related_disease_ids: ['onion_purple_blotch', 'onion_stemphylium_blight'],
    has_validated_disease_model: false,
  },
  {
    id: 'cabbage',
    crop_name: 'Cabbage',
    localized_names: { gu: 'કોબીજ', hi: 'पत्तागोभी' },
    scientific_name: 'Brassica oleracea var. capitata',
    category: 'Vegetables',
    image_url: '',
    description:
      'A cool-season cole crop grown for compact leafy heads. Clean nursery hygiene, crucifer crop rotation, and monitoring leaf margins for V-shaped yellowing help prevent Black Rot and caterpillar damage.',
    localized_summary: {
      gu: 'કોબીજ એ શિયાળુ શાકભાજી પાક છે. સ્વચ્છ ધરૂવાડિયું અને પાક ફેરબદલીથી કાળો સડો (Black Rot) અટકાવી શકાય છે.',
      hi: 'पत्तागोभी शीतकालीन सब्जी फसल है। स्वस्थ नर्सरी और गैर-गोभी फसलों के साथ फसल चक्र अपनाने से काला सड़न रोग कम होता है।',
    },
    growing_season: 'Rabi / Cool Season (September – February in plains)',
    growing_conditions: {
      temperature_c: '15°C – 22°C optimal head formation',
      sunlight: 'Full sun',
      humidity: '60% – 75%',
      spacing: '45 × 45 cm on ridges or raised beds',
      rainfall: 'Steady root-zone moisture without overhead wetting',
    },
    climate_requirements:
      'Cool, moist climate for crisp compact head formation; hot weather causes loose heads and bitterness.',
    watering_considerations: [
      'Keep soil moisture steady during head formation; sudden heavy irrigation after dryness splits mature heads.',
      'Prefer furrow or drip irrigation over overhead sprinklers to limit bacterial splash.',
    ],
    soil_information: {
      type: 'Rich, moisture-retentive sandy loam to clay loam',
      ph_range: '6.0 – 6.8 (acidic soils below pH 5.8 elevate clubroot risk)',
      drainage: 'Well-drained beds',
      organic_matter: 'Generous compost plus boron/molybdenum soil testing where deficiencies occur',
    },
    common_pests: [
      'Diamondback Moth (Plutella xylostella)',
      'Cabbage Head Borer and Aphids',
      'Tobacco Caterpillar (Spodoptera litura)',
    ],
    visible_symptoms: [
      'V-shaped yellow lesions starting at leaf margins with blackened veins inside (Black Rot).',
      'Dark brown to black concentric target spots on outer wrapper leaves (Alternaria Leaf Spot).',
      'Window-like scraping and shot-holes on tender inner leaves (Diamondback Moth).',
    ],
    preventive_care: [
      'Use certified disease-free seed and avoid working in cabbage fields when dew is heavy.',
      'Rotate out of all Brassica crops (cabbage, cauliflower, mustard, radish) for 2–3 years.',
      'Plant Indian mustard trap rows along borders as advised in IPM programs for Diamondback Moth.',
    ],
    harvesting_information:
      'Cut firm, compact heads cleanly at the base with 2–3 protective outer wrapper leaves using a sharp knife in cool morning hours.',
    suitable_farming_conditions:
      'Cool winter plains and temperate hilly vegetable tracts with reliable irrigation.',
    seasonal_considerations:
      'Warm humid early autumn plantings face higher Black Rot and Diamondback Moth pressure than mid-winter crops.',
    reference_sources: [
      'ICAR-Indian Institute of Vegetable Research (IIVR), Varanasi',
      'KVK Cole Crops Integrated Management Handbook',
    ],
    related_disease_ids: ['cabbage_black_rot', 'cabbage_alternaria_leaf_spot'],
    has_validated_disease_model: false,
  },
  {
    id: 'cauliflower',
    crop_name: 'Cauliflower',
    localized_names: { gu: 'ફ્લાવર', hi: 'फूलगोभी' },
    scientific_name: 'Brassica oleracea var. botrytis',
    category: 'Vegetables',
    image_url: '',
    description:
      'A cool-season Brassica vegetable prized for tender white curds. Matching cultivar maturity group (early, mid, late) to seasonal temperature and protecting seedlings from damping-off and downy mildew are essential.',
    localized_summary: {
      gu: 'ફ્લાવર માટે ઋતુ મુજબ યોગ્ય જાતની પસંદગી, સારી નિકાલવાળી જમીન અને તળછારા સામે સમયસર કાળજી જરૂરી છે.',
      hi: 'फूलगोभी में मौसम के अनुसार सही किस्म का चुनाव, उचित जल निकासी और मृदुरोमिल आसिता की रोकथाम गुणवत्तापूर्ण फूल के लिए आवश्यक है।',
    },
    growing_season: 'Early (Sept – Nov), Mid (Nov – Jan), and Late Rabi (Jan – March)',
    growing_conditions: {
      temperature_c: '15°C – 22°C for crisp white curd development',
      sunlight: 'Full sun (blanch curds with outer leaves where needed)',
      humidity: '60% – 75%',
      spacing: '45–60 × 45 cm depending on maturity group',
      rainfall: 'Consistent soil moisture via furrow or drip irrigation',
    },
    climate_requirements:
      'Highly sensitive to temperature mismatch—excess heat causes loose "ricy" or yellowish curds, while severe stress causes small "buttoning" curds.',
    watering_considerations: [
      'Provide even root-zone moisture from transplanting through curd expansion.',
      'Avoid overhead spraying onto developing curds to prevent bacterial soft rot and brown spotting.',
    ],
    soil_information: {
      type: 'Deep, fertile, well-drained loamy soil',
      ph_range: '6.0 – 6.8',
      drainage: 'Clean raised-bed drainage essential in early monsoon nurseries',
      organic_matter: 'Rich compost; check soil boron and molybdenum status to avoid hollow stem or whiptail',
    },
    common_pests: [
      'Diamondback Moth (Plutella xylostella)',
      'Cabbage Aphids (Brevicoryne brassicae)',
      'Cabbage Butterfly Larvae',
    ],
    visible_symptoms: [
      'Angular pale-yellow patches on upper leaf surfaces with white-gray downy growth underneath (Downy Mildew).',
      'V-shaped marginal yellowing with blackened leaf veins (Black Rot).',
      'Browning or loose grainy curds caused by heat stress or micronutrient imbalance.',
    ],
    preventive_care: [
      'Select maturity-appropriate certified cultivars for early, mid, or late sowing windows.',
      'Raise seedlings on well-drained solarized beds and avoid overcrowding in nurseries.',
      'Practice 2–3 year rotation away from cruciferous crops and remove harvest stalks promptly.',
    ],
    harvesting_information:
      'Harvest compact, bright-white curds while tight and firm before florets separate; retain a ring of clean inner leaves to shield curds during transport.',
    suitable_farming_conditions:
      'Cool irrigated loamy plains and mid-hill vegetable regions with dependable temperature transitions.',
    seasonal_considerations:
      'Cool misty winter mornings promote Downy Mildew in dense beds; ensure adequate plant spacing and airflow.',
    reference_sources: [
      'ICAR-Indian Institute of Vegetable Research (IIVR), Varanasi',
      'State Agricultural University Cole Crop Advisory',
    ],
    related_disease_ids: ['cauliflower_downy_mildew', 'cauliflower_black_rot'],
    has_validated_disease_model: false,
  },

  // ==================== FRUITS ====================
  {
    id: 'mango',
    crop_name: 'Mango',
    localized_names: { gu: 'કેરી (આંબો)', hi: 'आम' },
    scientific_name: 'Mangifera indica',
    category: 'Fruits',
    image_url: '',
    description:
      'India’s flagship perennial orchard fruit crop (including prized regional cultivars like Kesar, Alphonso, Dasheri, and Langra). Canopy pruning for sunlight penetration and vigilance during flowering protect against Powdery Mildew and Anthracnose.',
    localized_summary: {
      gu: 'આંબો એ ગુજરાત અને ભારતનો મુખ્ય ફળ પાક છે. મોર આવવાના સમયે ભૂકી છારો અને કાળા ડાઘાની ખાસ દેખરેખ રાખવી જરૂરી છે.',
      hi: 'आम भारत का प्रमुख फलदार वृक्ष है। बौर (फूल) आने के समय चूर्णिल आसिता और एंथ्रेक्नोज रोग से बचाव हेतु बाग की स्वच्छता आवश्यक है।',
    },
    growing_season: 'Perennial orchard; flowering Dec – Feb, harvest April – July (region-dependent)',
    growing_conditions: {
      temperature_c: '24°C – 32°C optimal; dry cool winter initiates flowering',
      sunlight: 'Full open sunlight; prune crowded inner canopy branches',
      humidity: 'Low humidity during flowering prevents mildew and blossom blight',
      spacing: '8 × 8 m to 10 × 10 m (closer in high-density Amrapali/Kesar orchards)',
      rainfall: '750 – 1500 mm; dry period before and during flowering is ideal',
    },
    climate_requirements:
      'Tropical to subtropical climate with distinct dry pre-flowering season; unseasonal rain or fog during flowering heavily depresses fruit set.',
    watering_considerations: [
      'Withhold irrigation for 1–2 months prior to flowering to encourage reproductive flush.',
      'Resume regular drip or basin irrigation from fruit set (pea stage) until 2 weeks before harvest to curb fruit drop.',
    ],
    soil_information: {
      type: 'Deep, well-drained alluvial, lateritic, or medium loam soils (>1.5 m depth)',
      ph_range: '5.5 – 7.5',
      drainage: 'Deep internal drainage essential; avoid high water tables and saline soils',
      organic_matter: 'Annual post-harvest basin manuring with well-rotted compost',
    },
    common_pests: [
      'Mango Hopper (Idioscopus spp. — secretes honeydew causing sooty mold)',
      'Mango Fruit Fly (Bactrocera dorsalis)',
      'Mango Mealybug and Stem Borer',
    ],
    visible_symptoms: [
      'White powdery coating blanketing flower panicles, tender shoots, and marble-sized fruits (Powdery Mildew).',
      'Dark sunken tear-stain blotches on leaves, blossoms, and ripening fruit skins (Anthracnose).',
      'Black sooty coating on leaves following sticky hopper honeydew.',
    ],
    preventive_care: [
      'Prune dead twigs, diseased branches, and overcrowded central limbs right after harvest to open canopy airflow.',
      'Keep orchard floors clear of fallen rotten fruits to break fruit-fly and spore cycles.',
      'Hang methyl-eugenol fruit fly traps in orchards ahead of fruit maturity as recommended by KVKs.',
    ],
    harvesting_information:
      'Harvest physiologically mature fruits (shoulders rising above stem base, slight tap-out of natural sap) using pole harvesters with nets, leaving a 1–2 cm stalk to avoid sap burn.',
    suitable_farming_conditions:
      'Deep well-drained frost-free orchard belts with dry winter flowering windows (e.g., Saurashtra, Konkan, Uttar Pradesh, Andhra Pradesh).',
    seasonal_considerations:
      'Cloudy, humid winter mornings during panicle emergence represent peak Powdery Mildew and Mango Hopper risk.',
    reference_sources: [
      'ICAR-Central Institute for Subtropical Horticulture (CISH), Lucknow',
      'Junagadh Agricultural University & KVK Mango Orchard Guide',
    ],
    related_disease_ids: ['mango_powdery_mildew', 'mango_anthracnose'],
    has_validated_disease_model: false,
  },
  {
    id: 'banana',
    crop_name: 'Banana',
    localized_names: { gu: 'કેળા', hi: 'केला' },
    scientific_name: 'Musa acuminata / Musa × paradisiaca',
    category: 'Fruits',
    image_url: '',
    description:
      'A high-yielding tropical fruit crop widely cultivated using tissue-cultured Grand Naine and regional varieties. Starting with virus-indexed tissue culture plants and maintaining clean drainage prevents Panama Wilt and Sigatoka leaf spot.',
    localized_summary: {
      gu: 'કેળા માટે રોગમુક્ત ટિશ્યુ કલ્ચર રોપા, ટપક સિંચાઈ અને પાનના ટપકાં (સિગાટોકા) તેમજ પનામા સુકારા સામે સ્વચ્છતા ખૂબ જરૂરી છે.',
      hi: 'केले की स्वस्थ खेती के लिए रोगमुक्त टिशू कल्चर पौधे, ड्रिप सिंचाई और सिगाटोका व पनामा उकठा रोग से बचाव हेतु जल निकासी जरूरी है।',
    },
    growing_season: 'Year-round planting (main cycles: June – July and Sept – Oct; 11–13 months to harvest)',
    growing_conditions: {
      temperature_c: '22°C – 32°C',
      sunlight: 'Full sun with windbreak protection against leaf tearing',
      humidity: '65% – 85%',
      spacing: '1.8 × 1.8 m or 1.5 × 1.8 m for Grand Naine under drip',
      rainfall: 'High water requirement (1500 – 2000 mm equivalent via drip)',
    },
    climate_requirements:
      'Warm, humid frost-free tropical climate protected from hot dry winds and severe cold (<10°C causes choking).',
    watering_considerations: [
      'Drip irrigation with fertigation delivers consistent moisture without waterlogging the shallow root mat.',
      'Cut deep drainage trenches across fields before monsoon to prevent root suffocation and wilt spread.',
    ],
    soil_information: {
      type: 'Deep, rich, well-drained alluvial or medium black loam',
      ph_range: '6.0 – 7.5',
      drainage: 'Good drainage strictly required',
      organic_matter: 'Generous compost and organic mulching around pseudostems',
    },
    common_pests: [
      'Banana Pseudostem Weevil (Odoiporus longicollis)',
      'Rhizome Weevil (Cosmopolites sordidus)',
      'Banana Aphid (Pentalonia nigronervosa — vector of Bunchy Top Virus)',
    ],
    visible_symptoms: [
      'Yellowing of older leaf margins progressing inward with reddish-brown internal vascular streaking in the pseudostem (Panama Wilt).',
      'Small pale-yellow streaks parallel to leaf veins turning dark brown with gray centers (Sigatoka Leaf Spot).',
      'Narrow, brittle, upright bunched leaves at the crown (Banana Bunchy Top).',
    ],
    preventive_care: [
      'Plant strictly certified virus-indexed tissue culture saplings rather than suckers from infected fields.',
      'Sanitize desuckering knives and footwear between blocks to stop soil-borne Panama Wilt movement.',
      'Remove heavily spotted old senescing leaves carefully to lower Sigatoka spore pressure.',
    ],
    harvesting_information:
      'Harvest bunches when fruit angles round off cleanly and floral ends dry (~100–120 days after flowering); cushion bunches carefully to prevent skin bruising.',
    suitable_farming_conditions:
      'Warm fertile river valleys and drip-irrigated plains across Gujarat, Maharashtra, Tamil Nadu, and Andhra Pradesh.',
    seasonal_considerations:
      'Monsoon humidity and morning dew drive rapid Sigatoka leaf spot expansion; prioritize drainage and airflow.',
    reference_sources: [
      'ICAR-National Research Centre for Banana (NRCB), Tiruchirappalli',
      'KVK Precision Banana Cultivation Handbook',
    ],
    related_disease_ids: ['banana_panama_wilt', 'banana_sigatoka_leaf_spot'],
    has_validated_disease_model: false,
  },
  {
    id: 'grapes',
    crop_name: 'Grapes',
    localized_names: { gu: 'દ્રાક્ષ', hi: 'अंगूर' },
    scientific_name: 'Vitis vinifera',
    category: 'Fruits',
    image_url: '',
    description:
      'A high-value trellis fruit crop grown intensively in semi-arid subtropical belts. Canopy management, weather-guided scouting after rains, and hygienic pruning are vital to protect vineyards from Downy and Powdery Mildew.',
    localized_summary: {
      gu: 'દ્રાક્ષની ખેતીમાં વેલાની છંટણી, હવાની અવરજવર અને તળછારા તેમજ ભૂકી છારાની હવામાન મુજબ દેખરેખ અત્યંત મહત્વની છે.',
      hi: 'अंगूर की खेती में लताओं की कटाई-छंटाई, हवा का संचार और बारिश व ओस के बाद मृदुरोमिल व चूर्णिल आसिता की निगरानी आवश्यक है।',
    },
    growing_season: 'Perennial vineyard; Foundation pruning (April) & Fruit pruning (October); harvest Feb – April',
    growing_conditions: {
      temperature_c: '20°C – 32°C',
      sunlight: 'Full sun with open trellis canopy management',
      humidity: 'Low to moderate during fruiting; high humidity after pruning spikes mildew risk',
      spacing: '2.7–3.0 × 1.5–1.8 m on Y-trellis or bower systems',
      rainfall: 'Dry sunny weather during flowering and berry ripening is ideal',
    },
    climate_requirements:
      'Warm, dry, sunny semi-arid climate; unseasonal rain or heavy dew during young shoot emergence creates severe Downy Mildew risk.',
    watering_considerations: [
      'Use precision drip irrigation adjusted to shoot growth, berry sizing, and veraison stages.',
      'Avoid excessive canopy wetness and high late-evening humidity inside dense trellises.',
    ],
    soil_information: {
      type: 'Well-drained sandy loam to medium black calcareous soils',
      ph_range: '6.5 – 7.5',
      drainage: 'Excellent internal drainage mandatory; vines decline rapidly in waterlogged or saline plots',
      organic_matter: 'Annual compost enrichment along drip rows',
    },
    common_pests: [
      'Grape Mealybug (Maconellicoccus hirsutus)',
      'Thrips (scarring young berries)',
      'Flea Beetle (Udadya)',
    ],
    visible_symptoms: [
      'Translucent yellow "oil spots" on upper leaf surfaces with white downy spore growth underneath (Downy Mildew).',
      'Ashy-white powdery coating on leaves, tendrils, and berries leading to berry cracking (Powdery Mildew).',
      'Sticky cottony clusters inside bunches from mealybugs.',
    ],
    preventive_care: [
      'Thin overcrowded shoots and leaves around fruit zones so sunlight and air dry bunches quickly.',
      'Collect and destroy pruned diseased canes and mummified berries outside the vineyard.',
      'Follow regional ICAR-NRCG weather-based vineyard disease advisories closely.',
    ],
    harvesting_information:
      'Harvest bunches once berries reach cultivar-specific sweetness (Brix) and color; clip clusters carefully in cool early morning hours without rubbing off the natural waxy bloom.',
    suitable_farming_conditions:
      'Semi-arid drip-irrigated trellised vineyards in Maharashtra, Karnataka, Tamil Nadu, and dry western regions.',
    seasonal_considerations:
      'Post-October unseasonal showers and cool misty mornings demand immediate Downy Mildew inspection on young shoots.',
    reference_sources: [
      'ICAR-National Research Centre for Grapes (NRCG), Pune',
      'State Horticulture Department Vineyard Management Manual',
    ],
    related_disease_ids: ['grapes_downy_mildew', 'grapes_powdery_mildew'],
    has_validated_disease_model: false,
  },
  {
    id: 'citrus',
    crop_name: 'Citrus',
    localized_names: { gu: 'લીંબુ / સંતરા (સાઇટ્રસ)', hi: 'नींबू वर्गीय फल (संतरा/नींबू)' },
    scientific_name: 'Citrus spp. (C. aurantifolia, C. reticulata, C. sinensis)',
    category: 'Fruits',
    image_url: '',
    description:
      'Encompasses Acid Lime (Kagzi Nimbu), Nagpur Mandarin, and Sweet Orange (Mosambi) orchards across India. Clean certified budwood, root-collar drainage, and Citrus Canker / Greening vigilance preserve long orchard life.',
    localized_summary: {
      gu: 'લીંબુ અને સંતરાના બગીચામાં રોગમુક્ત કલમ, થડ પાસે પાણી ન ભરાય તેવી કાળજી અને કેંકર રોગની નિયમિત તપાસ જરૂરી છે.',
      hi: 'नींबू वर्गीय बागों में रोगमुक्त पौध सामग्री, तने के पास जल जमाव से बचाव और कैंकर व ग्रीनिंग रोग की निगरानी आवश्यक है।',
    },
    growing_season: 'Perennial orchard; Bahar fruiting cycles (Ambe, Mrig, Hasta bahar)',
    growing_conditions: {
      temperature_c: '20°C – 34°C',
      sunlight: 'Full sunlight',
      humidity: 'Moderate; rain-driven wind spreads Citrus Canker rapidly',
      spacing: '5 × 5 m to 6 × 6 m depending on species and rootstock',
      rainfall: '700 – 1200 mm with clean basin drainage',
    },
    climate_requirements:
      'Subtropical to tropical frost-free climate; dry spells help regulate Bahar flowering flushes.',
    watering_considerations: [
      'Use double-ring basin or drip irrigation so water never directly wets the main trunk bark (prevents Phytophthora Gummosis).',
      'Maintain uniform moisture during fruit sizing to avoid fruit cracking and drop.',
    ],
    soil_information: {
      type: 'Deep, well-drained light to medium loamy soil free of hardpan or high free lime',
      ph_range: '6.0 – 7.5',
      drainage: 'Critical—poor drainage causes Phytophthora root rot and citrus decline',
      organic_matter: 'Annual compost and micronutrient soil checks (Zinc/Iron)',
    },
    common_pests: [
      'Citrus Leaf Miner (Phyllocnistis citrella — tunnels facilitate Canker entry)',
      'Asian Citrus Psyllid (Diaphorina citri — vector of Citrus Greening / HLB)',
      'Citrus Blackfly and Aphids',
    ],
    visible_symptoms: [
      'Raised corky tan-brown crater-like spots surrounded by bright yellow halos on leaves, twigs, and fruits (Citrus Canker).',
      'Asymmetrical blotchy yellow mottling on leaves with small lopsided bitter fruits (Citrus Greening / HLB).',
      'Dark oozing gum lesions near the lower trunk collar (Phytophthora Gummosis).',
    ],
    preventive_care: [
      'Plant strictly certified pathogen-free budded plants from accredited citrus nurseries.',
      'Prune and burn canker-affected twigs before monsoon onset and protect young flushes from leaf miners.',
      'Keep water away from tree trunks using double-ring basins or offset drip emitters.',
    ],
    harvesting_information:
      'Harvest when fruits reach full juice content and characteristic rind color break; clip neatly rather than pulling to avoid rind tearing and post-harvest decay.',
    suitable_farming_conditions:
      'Well-drained deep loams across Gujarat, Maharashtra (Vidarbha/Marathwada), Punjab, Madhya Pradesh, and Andhra Pradesh.',
    seasonal_considerations:
      'Wind-driven monsoon showers accelerate Citrus Canker, while fresh spring/monsoon flushes require leaf miner and psyllid monitoring.',
    reference_sources: [
      'ICAR-Central Citrus Research Institute (CCRI), Nagpur',
      'KVK Acid Lime & Mandarin Orchard Health Manual',
    ],
    related_disease_ids: ['citrus_canker', 'citrus_greening_hlb'],
    has_validated_disease_model: false,
  },
  {
    id: 'pomegranate',
    crop_name: 'Pomegranate',
    localized_names: { gu: 'દાડમ', hi: 'अनार' },
    scientific_name: 'Punica granatum',
    category: 'Fruits',
    image_url: '',
    description:
      'A drought-hardy semi-arid orchard crop widely cultivated in Gujarat, Maharashtra, Rajasthan, and Karnataka. Strict orchard sanitation, clean pruning tools, and Bacterial Blight prevention are vital for profitable harvests.',
    localized_summary: {
      gu: 'દાડમ એ અર્ધ-સૂકા વિસ્તારોનો ઉત્તમ ફળ પાક છે. બેક્ટેરિયલ બ્લાઇટ (તેલિયા ડાઘા) અટકાવવા બગીચાની સ્વચ્છતા અને સાધનોનું જંતુરહિતિકરણ જરૂરી છે.',
      hi: 'अनार अर्ध-शुष्क क्षेत्रों की लाभकारी फल फसल है। जीवाणु झुलसा (तेलिया रोग) से बचाव हेतु बाग की स्वच्छता और छंटाई औजारों की सफाई अत्यंत आवश्यक है।',
    },
    growing_season: 'Perennial orchard; Bahar management (Hasta, Ambe, or Mrig bahar)',
    growing_conditions: {
      temperature_c: '25°C – 35°C during fruit development; tolerates dry heat well',
      sunlight: 'Full unobstructed sun',
      humidity: 'Low dry humidity strongly preferred (high monsoon humidity escalates Bacterial Blight)',
      spacing: '4.5 × 3.0 m or 4.5 × 4.5 m',
      rainfall: 'Low to moderate (500 – 700 mm); dry fruiting season is ideal',
    },
    climate_requirements:
      'Semi-arid hot summers and cool dry winters yield sweet, deeply colored arils with lower disease pressure.',
    watering_considerations: [
      'Schedule steady drip irrigation; irregular dry-to-wet swings cause severe fruit cracking.',
      'Select Hasta or Ambe bahar in bacterial-blight-prone districts to avoid rainy fruit-development months.',
    ],
    soil_information: {
      type: 'Well-drained light sandy loam to medium loam (tolerates mild alkalinity)',
      ph_range: '6.5 – 7.8',
      drainage: 'High drainage mandatory to guard against Ceratocystis wilt',
      organic_matter: 'Annual organic compost applied after resting/pruning',
    },
    common_pests: [
      'Fruit Borer / Anar Butterfly (Deudorix isocrates)',
      'Shot-Hole Borer (associated with Wilt)',
      'Thrips and Aphids',
    ],
    visible_symptoms: [
      'Water-soaked dark brown-to-black oily spots on leaves and fruit rinds that crack in an L/Y shape (Bacterial Blight / Telya).',
      'Sudden yellowing and drying of individual branches or whole trees with dark wood staining (Pomegranate Wilt).',
      'Circular dark fungal spots with concentric rings on fruits and leaves (Cercospora / Fungal Spot).',
    ],
    preventive_care: [
      'Source certified blight-free tissue culture or air-layered saplings from clean nurseries.',
      'Sterilize pruning secateurs between trees and collect/burn fallen infected leaves and cracked fruits immediately.',
      'Give orchards a proper rest period between Bahar crops and avoid taking rainy-season Mrig bahar in blight-endemic areas.',
    ],
    harvesting_information:
      'Harvest 135–160 days after flowering when rinds turn glossy deep red/yellowish-red and produce a crisp metallic sound when tapped gently; clip close to the crown.',
    suitable_farming_conditions:
      'Dry semi-arid drip-irrigated orchards in Kutch/Banaskantha (Gujarat), Solapur/Nashik (Maharashtra), and Rajasthan.',
    seasonal_considerations:
      'Rainy, windy, humid weather triggers explosive Bacterial Blight outbreaks; shift Bahar timing and enforce strict sanitation.',
    reference_sources: [
      'ICAR-National Research Centre on Pomegranate (NRCP), Solapur',
      'KVK Pomegranate Bacterial Blight & Wilt Advisory',
    ],
    related_disease_ids: ['pomegranate_bacterial_blight', 'pomegranate_wilt'],
    has_validated_disease_model: false,
  },

  // ==================== CASH CROPS ====================
  {
    id: 'cotton',
    crop_name: 'Cotton',
    localized_names: { gu: 'કપાસ', hi: 'कपास' },
    scientific_name: 'Gossypium hirsutum / Gossypium arboreum',
    category: 'Cash Crops',
    image_url: '',
    description:
      'A cornerstone commercial fiber crop of Gujarat, Maharashtra, Telangana, and Punjab. Timely sowing, clean drainage, and Integrated Pest Management against pink bollworm and sucking pests protect boll quality.',
    localized_summary: {
      gu: 'કપાસ એ ગુજરાતનો મુખ્ય રોકડિયો પાક છે. સમયસર વાવણી, ખેતરની સ્વચ્છતા અને પાનના રોગો તેમજ ગુલાબી ઇયળની દેખરેખ અત્યંત જરૂરી છે.',
      hi: 'कपास प्रमुख नकदी फसल है। समय पर बुवाई, स्वच्छ खेत प्रबंधन और पत्ती रोगों व गुलाबी सुंडी की नियमित निगरानी उपज की रक्षा करती है।',
    },
    growing_season: 'Kharif (May – December / January)',
    growing_conditions: {
      temperature_c: '21°C – 35°C; frost-free boll opening period',
      sunlight: 'Abundant bright sunshine throughout boll development',
      humidity: 'Moderate; prolonged rainy spells drive Alternaria and Bacterial Blight',
      spacing: '90–120 × 45–60 cm depending on irrigated/rainfed hybrid',
      rainfall: '600 – 1000 mm with clear dry autumn for clean boll bursting',
    },
    climate_requirements:
      'Warm tropical/subtropical climate with at least 180 frost-free sunny days and dry weather at boll opening.',
    watering_considerations: [
      'Flowering and boll-development stages are most sensitive to drought stress.',
      'Avoid excessive vegetative watering and drain excess monsoon water promptly from black soils.',
    ],
    soil_information: {
      type: 'Deep black cotton soils (Vertisols) or fertile alluvial loams',
      ph_range: '6.5 – 8.0',
      drainage: 'Good surface drainage required on heavy black soils',
      organic_matter: 'Incorporate FYM and follow cotton-pulse or cotton-cereal rotation',
    },
    common_pests: [
      'Pink Bollworm (Pectinophora gossypiella)',
      'Whitefly (Bemisia tabaci — Leaf Curl vector in North India)',
      'Jassids / Leafhoppers and Thrips',
    ],
    visible_symptoms: [
      'Water-soaked angular dark leaf spots bounded by small veins ("Angular Leaf Spot") and blackened stem lesions (Bacterial Blight).',
      'Brown circular target spots on older leaves causing premature shedding (Alternaria Leaf Spot).',
      'Upward leaf cupping, thickened veins, and leaf-like outgrowths (enations) on leaf undersides (Cotton Leaf Curl Virus).',
    ],
    preventive_care: [
      'Use certified regional hybrids/varieties and avoid extending crop duration past December to break Pink Bollworm cycles.',
      'Destroy old cotton stalks promptly after final picking rather than stacking them near fields.',
      'Install pheromone traps for Pink Bollworm and yellow sticky traps for whiteflies early.',
    ],
    harvesting_information:
      'Pick dry, fully opened fluffy bolls cleanly in morning hours after dew evaporates; avoid mixing dried bracts or soil with seed cotton.',
    suitable_farming_conditions:
      'Black cotton soil belts of Gujarat, Maharashtra, and central India, plus irrigated northern alluvial plains.',
    seasonal_considerations:
      'Prolonged September rains elevate Bacterial Blight and boll rot; ensure good row airflow and prompt scouting.',
    reference_sources: [
      'ICAR-Central Institute for Cotton Research (CICR), Nagpur',
      'Anand / Junagadh Agricultural University Cotton IPM Bulletin',
    ],
    related_disease_ids: ['cotton_bacterial_blight', 'cotton_leaf_curl_virus', 'cotton_alternaria_leaf_spot'],
    has_validated_disease_model: false,
  },
  {
    id: 'sugarcane',
    crop_name: 'Sugarcane',
    localized_names: { gu: 'શેરડી', hi: 'गन्ना' },
    scientific_name: 'Saccharum officinarum',
    category: 'Cash Crops',
    image_url: '',
    description:
      'A long-duration (10–14 month) high-biomass cash crop grown across Uttar Pradesh, Maharashtra, Karnataka, and Gujarat. Planting certified Red Rot-free seed setts and avoiding diseased ratoon carry-over are critical.',
    localized_summary: {
      gu: 'શેરડી એ લાંબા ગાળાનો રોકડિયો પાક છે. લાલ સડો (Red Rot) અને ચાબુક આંજિયો અટકાવવા રોગમુક્ત બિયારણના ટુકડા પસંદ કરવા અત્યંત જરૂરી છે.',
      hi: 'गन्ना लंबी अवधि की नकदी फसल है। लाल सड़न (रेड रॉट) और कंडुआ रोग से बचाव हेतु स्वस्थ बीज टुकड़ों का चयन व जल निकासी अनिवार्य है।',
    },
    growing_season: 'Spring (Feb – March), Autumn (Oct – Nov), and Adsali (July – Aug)',
    growing_conditions: {
      temperature_c: '24°C – 35°C during grand growth; cooler dry nights (14°C–20°C) boost sucrose accumulation',
      sunlight: 'Full intense sunlight',
      humidity: '60% – 80% during active growth; lower during ripening',
      spacing: '90 – 120 cm wide-row trench planting (encourages airflow and drip)',
      rainfall: '1200 – 2000 mm equivalent via scheduled irrigation',
    },
    climate_requirements:
      'Long warm sunny growing period for stalk elongation followed by cool, dry sunny ripening months to maximize sugar recovery.',
    watering_considerations: [
      'Provide regular drip or furrow irrigation during germination, tillering, and grand growth phases.',
      'Avoid water stagnation in trenches, which spreads Red Rot rapidly through irrigation water.',
      'Reduce watering 3–4 weeks prior to harvest to improve sucrose content.',
    ],
    soil_information: {
      type: 'Deep, fertile, well-drained loam to medium clay loam',
      ph_range: '6.5 – 7.5',
      drainage: 'Essential—waterlogged soils trigger Red Rot and root decline',
      organic_matter: 'Trash mulching and green manuring conserve moisture and enrich organic carbon',
    },
    common_pests: [
      'Early Shoot Borer (Chilo infuscatellus)',
      'Top Borer (Scirpophaga excerptalis)',
      'Sugarcane Pyrilla and White Grub',
    ],
    visible_symptoms: [
      'Yellowing/drying of upper spindle leaves and reddened split cane interiors with white transverse bands and alcoholic odor (Red Rot).',
      'Long black whip-like dusty spore shoot emerging from the central growing point (Sugarcane Smut).',
      'Grass-like profuse thin pale tillers with poor cane formation (Grassy Shoot Disease).',
    ],
    preventive_care: [
      'Select certified seed cane strictly from disease-free nursery plots; inspect cut ends for any red discoloration.',
      'Use resistant regional cultivars and never ratoon a field showing Red Rot or heavy Smut.',
      'Uproot and destroy smut whips inside sealed sacks before black spores scatter in wind.',
    ],
    harvesting_information:
      'Harvest when brix/sucrose reaches maturity (10–14 months depending on planting season); cut flush at ground level and transport promptly to mills to avoid sucrose inversion.',
    suitable_farming_conditions:
      'Deep irrigated river valleys and canal-command areas across northern, western, and southern India.',
    seasonal_considerations:
      'Monsoon waterlogging accelerates Red Rot spread along furrows; maintain clean field drainage and inspect clumps monthly.',
    reference_sources: [
      'ICAR-Indian Institute of Sugarcane Research (IISR), Lucknow',
      'ICAR-Sugarcane Breeding Institute (SBI), Coimbatore',
    ],
    related_disease_ids: ['sugarcane_red_rot', 'sugarcane_smut'],
    has_validated_disease_model: false,
  },
  {
    id: 'groundnut',
    crop_name: 'Groundnut',
    localized_names: { gu: 'મગફળી', hi: 'मूँगफली' },
    scientific_name: 'Arachis hypogaea',
    category: 'Cash Crops',
    image_url: '',
    description:
      'A major leguminous oilseed cash crop widely grown across Saurashtra (Gujarat), Rajasthan, Andhra Pradesh, and Tamil Nadu. Friable soil for peg penetration, calcium nutrition, and Tikka leaf spot vigilance sustain pod fill.',
    localized_summary: {
      gu: 'મગફળી એ ગુજરાતનો અગ્રણી તેલીબિયાં પાક છે. ટીક્કાના ડાઘા અને ગેરુ રોગથી બચવા પાક ફેરબદલી અને સારા નિકાલવાળી ભૂરભૂરી જમીન જરૂરી છે.',
      hi: 'मूँगफली प्रमुख तिलहनी फसल है। टिक्का पत्ती धब्बा और रतुआ से बचाव हेतु भुरभुरी मिट्टी, फसल चक्र और नियमित जांच आवश्यक है।',
    },
    growing_season: 'Kharif (June – October) and Summer (February – May)',
    growing_conditions: {
      temperature_c: '25°C – 32°C',
      sunlight: 'Full sun',
      humidity: '55% – 75%',
      spacing: '30–45 × 10–15 cm depending on bunch or spreading type',
      rainfall: '500 – 750 mm well-distributed during flowering and pegging',
    },
    climate_requirements:
      'Warm, sunny tropical climate; dry weather during maturity prevents pod sprouting and Aspergillus contamination.',
    watering_considerations: [
      'Ensure adequate soil moisture during flowering, pegging, and pod-filling stages.',
      'Avoid standing water; excess moisture causes collar rot and yellowing.',
    ],
    soil_information: {
      type: 'Loose, friable well-drained sandy loam or red sandy soil for easy peg penetration',
      ph_range: '6.0 – 6.8',
      drainage: 'High drainage mandatory',
      organic_matter: 'Well-decomposed FYM plus soil-test-guided gypsum at pegging for well-filled pods',
    },
    common_pests: [
      'White Grub (Holotrichia consanguinea)',
      'Groundnut Leaf Miner and Tobacco Caterpillar',
      'Aphids and Thrips (vectors of Bud Necrosis)',
    ],
    visible_symptoms: [
      'Circular dark brown to black spots with yellow halos on leaves leading to early defoliation (Tikka Leaf Spot).',
      'Orange-red powdery pustules erupting on leaf undersides (Groundnut Rust).',
      'Sudden seedling collapse with black moldy spores at soil line (Collar Rot).',
    ],
    preventive_care: [
      'Rotate groundnut with cereals like pearl millet, sorghum, or maize to reduce leaf-spot residue.',
      'Sow certified bold, undamaged kernels and remove volunteer groundnut plants between seasons.',
      'Destroy infected crop haulms rather than leaving diseased debris on field surfaces.',
    ],
    harvesting_information:
      'Uproot when 75%–80% of pods show darkened inner shell veining and plump pink/tan kernels; dry pods promptly in clean sun to below 9% moisture to avoid aflatoxin.',
    suitable_farming_conditions:
      'Friable rainfed sandy-loam belts of Saurashtra and southern plateaus, plus irrigated summer loams.',
    seasonal_considerations:
      'High monsoon humidity and intermittent showers during August–September are peak periods for Tikka Leaf Spot and Rust.',
    reference_sources: [
      'ICAR-Directorate of Groundnut Research (DGR), Junagadh',
      'Junagadh Agricultural University Groundnut Production Guide',
    ],
    related_disease_ids: ['groundnut_tikka_leaf_spot', 'groundnut_rust'],
    has_validated_disease_model: false,
  },
  {
    id: 'soybean',
    crop_name: 'Soybean',
    localized_names: { gu: 'સોયાબીન', hi: 'सोयाबीन' },
    scientific_name: 'Glycine max',
    category: 'Cash Crops',
    image_url: '',
    description:
      'A vital Kharif oilseed and high-protein pulse-oil crop of central and western India. Broad-bed furrow (BBF) sowing protects against monsoon extremes while early scouting curbs Yellow Mosaic and Rust.',
    localized_summary: {
      gu: 'સોયાબીન એ પ્રોટીન અને તેલથી સમૃદ્ધ ખરીફ પાક છે. ગાદી ક્યારા (BBF) પદ્ધતિ અને પીળિયા રોગ પ્રતિકારક જાતોથી ઉત્તમ ઉત્પાદન મળે છે.',
      hi: 'सोयाबीन प्रोटीन व तेल से भरपूर प्रमुख खरीफ फसल है। ब्रॉड-बेड फरो (BBF) बुवाई और रोग-रोधी किस्में पीला मोज़ेक व रतुआ से बचाती हैं।',
    },
    growing_season: 'Kharif (June – October)',
    growing_conditions: {
      temperature_c: '22°C – 32°C',
      sunlight: 'Full sun',
      humidity: '60% – 75%',
      spacing: '45 × 5–7 cm on Broad-Bed Furrow (BBF) or ridge-furrow',
      rainfall: '600 – 900 mm well-distributed',
    },
    climate_requirements:
      'Warm monsoon climate with clear dry autumn weeks during pod maturation and harvest.',
    watering_considerations: [
      'Mostly rainfed; provide protective irrigation during long dry breaks at flowering and pod-filling stages.',
      'Use Broad-Bed Furrow planting so heavy rains drain cleanly while moderate rain is conserved.',
    ],
    soil_information: {
      type: 'Well-drained fertile medium black clay loam or silty loam',
      ph_range: '6.0 – 7.2',
      drainage: 'Essential—waterlogging stunts nodulation and promotes Charcoal Rot later',
      organic_matter: 'Well-rotted compost and Bradyrhizobium japonicum seed inoculation where recommended',
    },
    common_pests: [
      'Girdle Beetle (Obereopsis brevis)',
      'Stem Fly (Melanagromyza sojae)',
      'Semilooper and Tobacco Caterpillar',
      'Whitefly (vector of Yellow Mosaic)',
    ],
    visible_symptoms: [
      'Bright yellow-green mosaic mottling across trifoliate leaves with reduced pod set (Soybean Yellow Mosaic).',
      'Tiny tan-to-reddish-brown powdery rust pustules clustered on lower leaf undersides (Soybean Rust).',
      'Drooping upper shoots with two parallel girdle rings on stems (Girdle Beetle).',
    ],
    preventive_care: [
      'Use certified YMV- and Rust-tolerant soybean varieties recommended by ICAR-IISR Indore.',
      'Adopt Broad-Bed Furrow (BBF) or ridge-furrow planting to prevent waterlogging stress.',
      'Rogue out early mosaic-infected seedlings and monitor whiteflies with yellow sticky traps.',
    ],
    harvesting_information:
      'Harvest promptly when 90%–95% of pods turn brown/tan and seeds rattle cleanly (14%–16% moisture) to avoid pod shattering; dry to ~10%–11% moisture for storage.',
    suitable_farming_conditions:
      'Well-drained medium black soil belts across Madhya Pradesh, Maharashtra, Rajasthan, and eastern Gujarat.',
    seasonal_considerations:
      'Prolonged overcast monsoon weeks with high humidity increase Soybean Rust pressure, whereas dry mid-season breaks heighten Charcoal Rot and whitefly spread.',
    reference_sources: [
      'ICAR-Indian Institute of Soybean Research (IISR), Indore',
      'KVK Soybean Broad-Bed Furrow & Disease Advisory',
    ],
    related_disease_ids: ['soybean_yellow_mosaic', 'soybean_rust'],
    has_validated_disease_model: false,
  },
];
