import type { LanguageCode, ScreeningStatus } from '../../shared/types.ts';

export type NavSection =
  | 'dashboard'
  | 'scan'
  | 'history'
  | 'crops'
  | 'diseases'
  | 'assistant'
  | 'weather'
  | 'reports'
  | 'settings';

export interface TranslationDictionary {
  brandTagline: string;
  nav: Record<NavSection, string>;
  topbar: {
    searchPlaceholder: string;
    searchNoResults: string;
    notifications: string;
    noAlerts: string;
    themeLight: string;
    themeDark: string;
    demoUser: string;
    demoModeLabel: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  statuses: Record<ScreeningStatus, string>;
  confidence: {
    Low: string;
    Moderate: string;
    High: string;
    'Insufficient Evidence': string;
  };
  dashboard: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    startNewScan: string;
    openAssistant: string;
    demoNoticeTitle: string;
    demoNoticeBody: string;
    kpiTotalScans: string;
    kpiHealthyResults: string;
    kpiPotentialAlerts: string;
    kpiVerificationNeeded: string;
    chartActivityTitle: string;
    chartDistributionTitle: string;
    chartCropTitle: string;
    recentActivityTitle: string;
    recentRecommendationsTitle: string;
    viewAllHistory: string;
    frequentCropsTitle: string;
    cropHealthOverview: string;
    scansUnit: string;
    demoTag: string;
    liveTag: string;
    kpiOfRecords: string;
    kpiPreliminaryFlags: string;
    kpiKvkReview: string;
    countsSummary: string;
  };
  scan: {
    pageTitle: string;
    pageSubtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    dropzoneTitle: string;
    dropzoneHint: string;
    browseFiles: string;
    loadSampleBtn: string;
    removeImage: string;
    replaceImage: string;
    selectCropLabel: string;
    extensibleNote: string;
    analyzeButton: string;
    analyzingText: string;
    scientificDisclaimerTitle: string;
    scientificDisclaimerBody: string;
    resultTitle: string;
    visualObservations: string;
    possibleCondition: string;
    confidenceCategory: string;
    imageQuality: string;
    possibleSymptoms: string;
    recommendedNextSteps: string;
    screeningLimitations: string;
    differentialNotes: string;
    expertVerificationNote: string;
    askAssistantAboutScan: string;
    downloadPdfReport: string;
    feedbackTitle: string;
    feedbackPlaceholder: string;
    feedbackSubmit: string;
    feedbackSaved: string;
    emptyResultTitle: string;
    emptyResultBody: string;
    nonLeafNotice: string;
  };
  history: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    allCrops: string;
    allStatuses: string;
    exportCsv: string;
    scanId: string;
    dateTime: string;
    crop: string;
    result: string;
    status: string;
    actions: string;
    openDetails: string;
    deleteScan: string;
    emptyTitle: string;
    emptyBody: string;
    storageLabel: string;
  };
  crops: {
    pageTitle: string;
    pageSubtitle: string;
    overview: string;
    growingConditions: string;
    watering: string;
    soilInfo: string;
    preventiveCare: string;
    seasonalNotes: string;
    relatedDiseases: string;
    viewInDiseaseLibrary: string;
  };
  diseases: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    allCrops: string;
    symptoms: string;
    causes: string;
    riskFactors: string;
    prevention: string;
    expertHelp: string;
    verifiedRefLabel: string;
    localizedAdvisory: string;
    educationalNotice: string;
  };
  assistant: {
    pageTitle: string;
    pageSubtitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    sendButton: string;
    thinkingText: string;
    contextScanLabel: string;
    noScanContext: string;
    suggestedLabel: string;
    safetyNotice: string;
    clearChat: string;
    exampleQuestions: string[];
  };
  weather: {
    pageTitle: string;
    pageSubtitle: string;
    demoBannerTitle: string;
    temperature: string;
    humidity: string;
    rainfall: string;
    windSpeed: string;
    condition: string;
    guidanceTitle: string;
    configTitle: string;
    configBody: string;
  };
  reports: {
    pageTitle: string;
    pageSubtitle: string;
    summaryTitle: string;
    cropStatsTitle: string;
    individualReportTitle: string;
    selectScanLabel: string;
    downloadPdf: string;
    exportCsv: string;
    printReport: string;
    noScansAvailable: string;
  };
  settings: {
    pageTitle: string;
    pageSubtitle: string;
    appearanceTitle: string;
    languageTitle: string;
    profileTitle: string;
    storageTitle: string;
    resetDemoButton: string;
    resetDemoDone: string;
    mlArchitectureTitle: string;
    mlArchitectureSubtitle: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandTagline: 'Smart Farming. Healthier Crops. Better Tomorrow.',
    nav: {
      dashboard: 'Dashboard',
      scan: 'Scan Crop',
      history: 'Scan History',
      crops: 'Crop Library',
      diseases: 'Disease Library',
      assistant: 'AI Farming Assistant',
      weather: 'Weather & Insights',
      reports: 'Reports',
      settings: 'Settings',
    },
    topbar: {
      searchPlaceholder: 'Search crops, diseases, or scan IDs...',
      searchNoResults: 'No matching crops, diseases, or scans found.',
      notifications: 'Crop Alerts',
      noAlerts: 'No pending verification alerts.',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
      demoUser: 'Demo Farmer Profile',
      demoModeLabel: 'Demo Mode',
      languageLabel: 'Language',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    statuses: {
      'No obvious issue detected': 'No obvious issue detected',
      'Possible disease indicators': 'Possible disease indicators',
      'Needs further verification': 'Needs further verification',
      'Unable to determine': 'Unable to determine',
    },
    confidence: {
      Low: 'Low',
      Moderate: 'Moderate',
      High: 'High',
      'Insufficient Evidence': 'Insufficient Evidence',
    },
    dashboard: {
      welcomeTitle: 'Welcome to Krishit AI',
      welcomeSubtitle:
        'Understand your crops better with AI-powered crop health screening and agricultural insights.',
      startNewScan: 'Start New Crop Scan',
      openAssistant: 'Ask Farming Assistant',
      demoNoticeTitle: 'Sample Demonstration Records Included',
      demoNoticeBody:
        'Initial baseline records are clearly marked as Demo Data so you can explore analytics and reports immediately. Every new leaf you scan is analyzed live and saved to local persistence.',
      kpiTotalScans: 'Total Crop Scans',
      kpiHealthyResults: 'No Obvious Issue',
      kpiPotentialAlerts: 'Possible Disease Indicators',
      kpiVerificationNeeded: 'Needs Verification / Unclear',
      chartActivityTitle: 'Monthly Scanning Trends',
      chartDistributionTitle: 'Screening Outcome Distribution',
      chartCropTitle: 'Scans by Crop Category',
      recentActivityTitle: 'Recent Screening Activity',
      recentRecommendationsTitle: 'Recent Preventive Recommendations',
      viewAllHistory: 'View full scan history',
      frequentCropsTitle: 'Frequently Scanned Crops',
      cropHealthOverview: 'Crop Health Overview',
      scansUnit: 'scans',
      demoTag: 'Demo Record',
      liveTag: 'Live AI Scan',
      kpiOfRecords: 'of records',
      kpiPreliminaryFlags: 'Preliminary visual flags',
      kpiKvkReview: 'Recommended for KVK review',
      countsSummary: '{live} live · {demo} demo records',
    },
    scan: {
      pageTitle: 'AI Crop Leaf Screening',
      pageSubtitle:
        'Upload a clear photograph of a single crop leaf for preliminary visual observation and preventive guidance.',
      step1Title: '1. Upload Leaf Photograph',
      step2Title: '2. Select Crop Type',
      step3Title: '3. Preliminary Screening Assessment',
      dropzoneTitle: 'Drag and drop a leaf photo here, or browse files',
      dropzoneHint: 'Supports JPG, JPEG, PNG, WEBP up to 5 MB. Automatically optimized before upload.',
      browseFiles: 'Browse Image',
      loadSampleBtn: 'Load Sample Tomato Leaf',
      removeImage: 'Remove',
      replaceImage: 'Replace Image',
      selectCropLabel: 'Select the crop shown in the photograph',
      extensibleNote: 'Architecture is extensible for additional regional crops and trained models.',
      analyzeButton: 'Run Preliminary Screening',
      analyzingText: 'Examining visible leaf patterns via server-side Gemini Vision...',
      scientificDisclaimerTitle: 'Preliminary Visual Screening Only',
      scientificDisclaimerBody:
        'Krishit AI uses multimodal image understanding to note visible leaf symptoms and suggest safe monitoring steps. It is not a scientifically validated diagnostic classifier or calibrated probability test. Always confirm findings with a qualified agricultural specialist or local Krishi Vigyan Kendra (KVK).',
      resultTitle: 'Screening Result',
      visualObservations: 'Visible Observations',
      possibleCondition: 'Possible Condition',
      confidenceCategory: 'Qualitative Confidence',
      imageQuality: 'Image Suitability',
      possibleSymptoms: 'Notable Symptom Patterns',
      recommendedNextSteps: 'Recommended Next Steps',
      screeningLimitations: 'Screening Limitations & Uncertainty',
      differentialNotes: 'Similar Conditions to Keep in Mind',
      expertVerificationNote:
        'Before choosing crop protection inputs, share clear field photos or leaf samples with your local Krishi Vigyan Kendra (KVK) or licensed agronomist.',
      askAssistantAboutScan: 'Ask Assistant About This Scan',
      downloadPdfReport: 'Download PDF Report',
      feedbackTitle: 'Record Field Verification Feedback',
      feedbackPlaceholder: 'Was this screening helpful? Add agronomist notes or field outcome...',
      feedbackSubmit: 'Save Feedback',
      feedbackSaved: 'Feedback saved for this scan record.',
      emptyResultTitle: 'Ready for Leaf Screening',
      emptyResultBody:
        'Upload a crisp daylight leaf photo and select Tomato, Potato, or Bell Pepper to receive structured observations, uncertainty notes, and next steps.',
      nonLeafNotice: 'Image was flagged as not showing clear plant foliage. Please photograph a single crop leaf in daylight.',
    },
    history: {
      pageTitle: 'Scan History',
      pageSubtitle: 'Review, filter, inspect, export, or remove saved crop screening records.',
      searchPlaceholder: 'Search by scan ID, crop, or observation...',
      allCrops: 'All Crops',
      allStatuses: 'All Statuses',
      exportCsv: 'Export CSV',
      scanId: 'Scan ID',
      dateTime: 'Date & Time',
      crop: 'Crop',
      result: 'Preliminary Finding',
      status: 'Status',
      actions: 'Actions',
      openDetails: 'Inspect',
      deleteScan: 'Delete',
      emptyTitle: 'No matching scan records',
      emptyBody: 'Try adjusting your filters or run a new crop leaf scan to create a persisted record.',
      storageLabel: 'Persistence Layer',
    },
    crops: {
      pageTitle: 'Crop Library',
      pageSubtitle: 'Structured agronomy guides covering growing conditions, watering, soil health, and seasonal care.',
      overview: 'Crop Overview',
      growingConditions: 'Growing Conditions',
      watering: 'Watering Considerations',
      soilInfo: 'Soil Information',
      preventiveCare: 'Preventive Care Practices',
      seasonalNotes: 'Seasonal Considerations',
      relatedDiseases: 'Related Disease Library Entries',
      viewInDiseaseLibrary: 'Open in Disease Library',
    },
    diseases: {
      pageTitle: 'Disease Library',
      pageSubtitle: 'Searchable educational reference for common Tomato, Potato, and Bell Pepper conditions.',
      searchPlaceholder: 'Search by disease name, symptom, or pathogen...',
      allCrops: 'All Crops',
      symptoms: 'Common Visible Symptoms',
      causes: 'General Causes',
      riskFactors: 'Environmental Risk Factors',
      prevention: 'Preventive Practices',
      expertHelp: 'When to Seek Expert Assistance',
      verifiedRefLabel: 'Verified Agricultural Reference',
      localizedAdvisory: 'Multilingual Extension Summary',
      educationalNotice:
        'Entries below summarize verified public agricultural extension references for farmer education. They do not prescribe chemical dosages.',
    },
    assistant: {
      pageTitle: 'Krishit AI Assistant',
      pageSubtitle: 'Ask crop health, preventive care, watering, or scan-interpretation questions in English, Gujarati, or Hindi.',
      welcomeMessage:
        'Namaste! I am Krishit AI Assistant. Ask me about leaf spots, blight differences, preventive crop care, soil and watering practices, or attach a previous scan to discuss its observations.',
      inputPlaceholder: 'Ask a crop health or farming question...',
      sendButton: 'Send',
      thinkingText: 'Preparing guidance...',
      contextScanLabel: 'Attach Scan Context',
      noScanContext: 'General farming question (no scan attached)',
      suggestedLabel: 'Example Questions',
      safetyNotice:
        'Educational assistance only. Krishit AI avoids unverified pesticide dosages—consult a local agronomist or KVK for chemical or high-impact decisions.',
      clearChat: 'New Session',
      exampleQuestions: [
        'Why are black spots appearing on my tomato leaves?',
        'What are common signs of late blight?',
        'How should I monitor crop health?',
        'What is the difference between early blight and late blight?',
      ],
    },
    weather: {
      pageTitle: 'Weather & Farming Insights',
      pageSubtitle: 'Weather-linked crop vigilance and canopy management guidance.',
      demoBannerTitle: 'Demo Weather Mode — Not Live Telemetry',
      temperature: 'Temperature',
      humidity: 'Relative Humidity',
      rainfall: 'Rainfall (24h)',
      windSpeed: 'Wind Speed',
      condition: 'Condition',
      guidanceTitle: 'Weather-Linked Preventive Crop Guidance',
      configTitle: 'Future Live Weather API Integration',
      configBody:
        'Krishit AI never fabricates live weather readings. To enable real-time regional weather in a future deployment, configure WEATHER_API_KEY and WEATHER_DEFAULT_CITY in your server environment and connect an OpenWeatherMap or IMD weather adapter in backend/routes/api.ts.',
    },
    reports: {
      pageTitle: 'Reports & Export',
      pageSubtitle: 'View crop-wise scan summaries, generate individual PDF screening reports, and export scan history.',
      summaryTitle: 'Crop Health Summary Report',
      cropStatsTitle: 'Crop-Wise Screening Statistics',
      individualReportTitle: 'Individual Scan Report Preview',
      selectScanLabel: 'Select scan record',
      downloadPdf: 'Download PDF Report',
      exportCsv: 'Export All Scans (CSV)',
      printReport: 'Print Preview',
      noScansAvailable: 'No scans available yet. Complete a crop scan to generate a report.',
    },
    settings: {
      pageTitle: 'Settings & Architecture',
      pageSubtitle: 'Manage theme, language preference, demo profile, storage status, and future ML classifier roadmap.',
      appearanceTitle: 'Appearance & Theme',
      languageTitle: 'Preferred Language',
      profileTitle: 'User Mode & Profile',
      storageTitle: 'Data Persistence & Storage',
      resetDemoButton: 'Restore Sample Demo Scans',
      resetDemoDone: 'Sample demonstration scans have been restored.',
      mlArchitectureTitle: 'AI Screening & Future ML Model Architecture',
      mlArchitectureSubtitle:
        'Gemini multimodal visual screening is kept strictly separate from future trained crop disease classifiers (MobileNetV2 / EfficientNetB0).',
    },
  },
  gu: {
    brandTagline: 'સ્માર્ટ ખેતી. તંદુરસ્ત પાક. ઉજ્જવળ આવતીકાલ.',
    nav: {
      dashboard: 'ડેશબોર્ડ',
      scan: 'પાક સ્કેન કરો',
      history: 'સ્કેન ઇતિહાસ',
      crops: 'પાક માહિતી કોષ',
      diseases: 'રોગ માહિતી કોષ',
      assistant: 'AI કૃષિ સહાયક',
      weather: 'હવામાન અને સલાહ',
      reports: 'અહેવાલો',
      settings: 'સેટિંગ્સ',
    },
    topbar: {
      searchPlaceholder: 'પાક, રોગ અથવા સ્કેન આઈડી શોધો...',
      searchNoResults: 'કોઈ મેળ ખાતા પાક, રોગ અથવા સ્કેન મળ્યા નથી.',
      notifications: 'પાક સૂચનાઓ',
      noAlerts: 'ચકાસણી માટે કોઈ બાકી સૂચના નથી.',
      themeLight: 'લાઇટ મોડ',
      themeDark: 'ડાર્ક મોડ',
      demoUser: 'ડેમો ખેડૂત પ્રોફાઇલ',
      demoModeLabel: 'ડેમો મોડ',
      languageLabel: 'ભાષા',
      menuOpen: 'મેનૂ ખોલો',
      menuClose: 'મેનૂ બંધ કરો',
    },
    statuses: {
      'No obvious issue detected': 'કોઈ સ્પષ્ટ સમસ્યા જણાઈ નથી',
      'Possible disease indicators': 'સંભવિત રોગના સંકેતો',
      'Needs further verification': 'વધુ ચકાસણી જરૂરી છે',
      'Unable to determine': 'નક્કી કરી શકાયું નથી',
    },
    confidence: {
      Low: 'ઓછો વિશ્વાસ',
      Moderate: 'મધ્યમ વિશ્વાસ',
      High: 'ઉચ્ચ વિશ્વાસ',
      'Insufficient Evidence': 'અપૂરતા પુરાવા',
    },
    dashboard: {
      welcomeTitle: 'કૃષિત AI માં આપનું સ્વાગત છે',
      welcomeSubtitle:
        'AI આધારિત પાક આરોગ્ય તપાસ અને કૃષિ માહિતી દ્વારા તમારા પાકને વધુ સારી રીતે સમજો.',
      startNewScan: 'નવું પાક સ્કેન શરૂ કરો',
      openAssistant: 'કૃષિ સહાયકને પૂછો',
      demoNoticeTitle: 'નમૂનારૂપ ડેમો રેકોર્ડ્સ સામેલ છે',
      demoNoticeBody:
        'શરૂઆતના રેકોર્ડ્સ ડેમો ડેટા તરીકે સ્પષ્ટ દર્શાવેલ છે જેથી તમે ગ્રાફ અને અહેવાલો જોઈ શકો. તમે સ્કેન કરેલું દરેક નવું પાંદડું જીવંત વિશ્લેષણ બાદ લોકલ સ્ટોરેજમાં સાચવવામાં આવે છે.',
      kpiTotalScans: 'કુલ પાક સ્કેન',
      kpiHealthyResults: 'સ્પષ્ટ સમસ્યા નથી',
      kpiPotentialAlerts: 'સંભવિત રોગ સંકેતો',
      kpiVerificationNeeded: 'ચકાસણી જરૂરી / અસ્પષ્ટ',
      chartActivityTitle: 'માસિક સ્કેનિંગ વલણ',
      chartDistributionTitle: 'તપાસ પરિણામ વિતરણ',
      chartCropTitle: 'પાક મુજબ સ્કેન વિભાજન',
      recentActivityTitle: 'તાજેતરની સ્કેન પ્રવૃત્તિ',
      recentRecommendationsTitle: 'તાજેતરની સાવચેતીભરી ભલામણો',
      viewAllHistory: 'સંપૂર્ણ સ્કેન ઇતિહાસ જુઓ',
      frequentCropsTitle: 'વધુ સ્કેન કરાયેલા પાક',
      cropHealthOverview: 'પાક આરોગ્ય ઝાંખી',
      scansUnit: 'સ્કેન',
      demoTag: 'ડેમો રેકોર્ડ',
      liveTag: 'લાઇવ AI સ્કેન',
      kpiOfRecords: 'કુલ રેકોર્ડમાંથી',
      kpiPreliminaryFlags: 'પ્રાથમિક દ્રશ્ય સંકેતો',
      kpiKvkReview: 'KVK ચકાસણી ભલામણ',
      countsSummary: '{live} લાઇવ · {demo} ડેમો રેકોર્ડ્સ',
    },
    scan: {
      pageTitle: 'AI પાક પાંદડા તપાસ',
      pageSubtitle:
        'પ્રાથમિક દ્રશ્ય અવલોકન અને સાવચેતી માર્ગદર્શન માટે પાકના એક સ્પષ્ટ પાંદડાનો ફોટો અપલોડ કરો.',
      step1Title: '૧. પાંદડાનો ફોટો અપલોડ કરો',
      step2Title: '૨. પાક પસંદ કરો',
      step3Title: '૩. પ્રાથમિક તપાસ પરિણામ',
      dropzoneTitle: 'પાંદડાનો ફોટો અહીં મૂકો અથવા ફાઇલ પસંદ કરો',
      dropzoneHint: 'JPG, JPEG, PNG, WEBP (મહત્તમ 5 MB). અપલોડ પહેલાં આપમેળે સંકુચિત થાય છે.',
      browseFiles: 'ફોટો પસંદ કરો',
      loadSampleBtn: 'નમૂના ટામેટાનું પાંદડું લોડ કરો',
      removeImage: 'દૂર કરો',
      replaceImage: 'ફોટો બદલો',
      selectCropLabel: 'ફોટામાં દર્શાવેલ પાક પસંદ કરો',
      extensibleNote: 'ભવિષ્યમાં વધુ પ્રાદેશિક પાકો અને પ્રશિક્ષિત મોડેલ ઉમેરવા માટે સજ્જ.',
      analyzeButton: 'પ્રાથમિક તપાસ શરૂ કરો',
      analyzingText: 'સર્વર-સાઇડ Gemini Vision દ્વારા પાંદડાના લક્ષણો તપાસી રહ્યા છીએ...',
      scientificDisclaimerTitle: 'માત્ર પ્રાથમિક દ્રશ્ય તપાસ',
      scientificDisclaimerBody:
        'કૃષિત AI માત્ર ફોટામાં દેખાતા લક્ષણોનું અવલોકન કરે છે. આ વૈજ્ઞાનિક લેબોરેટરી નિદાન નથી. કોઈપણ નિર્ણય પહેલાં સ્થાનિક કૃષિ વિજ્ઞાન કેન્દ્ર (KVK) અથવા નિષ્ણાતની ખાતરી અવશ્ય કરો.',
      resultTitle: 'તપાસનું પરિણામ',
      visualObservations: 'દ્રશ્ય અવલોકનો',
      possibleCondition: 'સંભવિત સ્થિતિ',
      confidenceCategory: 'ગુણાત્મક વિશ્વાસ સ્તર',
      imageQuality: 'ફોટાની ગુણવત્તા',
      possibleSymptoms: 'નોંધપાત્ર લક્ષણો',
      recommendedNextSteps: 'સૂચવેલ આગળના પગલાં',
      screeningLimitations: 'તપાસની મર્યાદાઓ અને અનિશ્ચિતતા',
      differentialNotes: 'સમાન દેખાતી અન્ય સ્થિતિઓ',
      expertVerificationNote:
        'કોઈપણ દવા અથવા ઉપચાર પસંદ કરતા પહેલાં સ્થાનિક કૃષિ વિજ્ઞાન કેન્દ્ર (KVK) અથવા કૃષિ નિષ્ણાતને ફોટો અથવા નમૂનો બતાવો.',
      askAssistantAboutScan: 'આ સ્કેન વિશે સહાયકને પૂછો',
      downloadPdfReport: 'PDF અહેવાલ ડાઉનલોડ કરો',
      feedbackTitle: 'ખેતર ચકાસણી પ્રતિભાવ નોંધો',
      feedbackPlaceholder: 'શું આ માહિતી ઉપયોગી હતી? નિષ્ણાતનો અભિપ્રાય નોંધો...',
      feedbackSubmit: 'પ્રતિભાવ સાચવો',
      feedbackSaved: 'આ સ્કેન માટે તમારો પ્રતિભાવ સાચવવામાં આવ્યો છે.',
      emptyResultTitle: 'પાંદડાની તપાસ માટે તૈયાર',
      emptyResultBody:
        'દિવસના પ્રકાશમાં લીધેલ સ્પષ્ટ પાંદડાનો ફોટો અપલોડ કરો અને ટામેટા, બટાકા અથવા શિમલા મરચા પસંદ કરો.',
      nonLeafNotice: 'અપલોડ કરેલ ફોટો પાકના પાંદડાનો જણાતો નથી. કૃપા કરીને સ્પષ્ટ પાંદડાનો ફોટો અપલોડ કરો.',
    },
    history: {
      pageTitle: 'સ્કેન ઇતિહાસ',
      pageSubtitle: 'સાચવેલા પાક તપાસ રેકોર્ડ્સ શોધો, ફિલ્ટર કરો, તપાસો અથવા નિકાસ કરો.',
      searchPlaceholder: 'સ્કેન આઈડી, પાક અથવા અવલોકન શોધો...',
      allCrops: 'બધા પાક',
      allStatuses: 'બધી સ્થિતિઓ',
      exportCsv: 'CSV નિકાસ કરો',
      scanId: 'સ્કેન આઈડી',
      dateTime: 'તારીખ અને સમય',
      crop: 'પાક',
      result: 'પ્રાથમિક તારણ',
      status: 'સ્થિતિ',
      actions: 'ક્રિયાઓ',
      openDetails: 'વિગતો જુઓ',
      deleteScan: 'કાઢી નાખો',
      emptyTitle: 'કોઈ સ્કેન રેકોર્ડ મળ્યો નથી',
      emptyBody: 'ફિલ્ટર બદલો અથવા નવું પાક સ્કેન કરો.',
      storageLabel: 'ડેટા સંગ્રહ પદ્ધતિ',
    },
    crops: {
      pageTitle: 'પાક માહિતી કોષ',
      pageSubtitle: 'ઉગાડવાની પરિસ્થિતિ, પિયત, જમીન અને મોસમી કાળજી અંગેની વ્યવસ્થિત માહિતી.',
      overview: 'પાક પરિચય',
      growingConditions: 'અનુકૂળ હવામાન અને વાતાવરણ',
      watering: 'પિયતની કાળજી',
      soilInfo: 'જમીનની માહિતી',
      preventiveCare: 'સાવચેતીના પગલાં',
      seasonalNotes: 'મોસમી ધ્યાન રાખવાની બાબતો',
      relatedDiseases: 'સંબંધિત રોગોની માહિતી',
      viewInDiseaseLibrary: 'રોગ માહિતી કોષમાં જુઓ',
    },
    diseases: {
      pageTitle: 'રોગ માહિતી કોષ',
      pageSubtitle: 'ટામેટા, બટાકા અને શિમલા મરચાના મુખ્ય રોગો માટે શોધી શકાય તેવી શૈક્ષણિક માર્ગદર્શિકા.',
      searchPlaceholder: 'રોગનું નામ અથવા લક્ષણ શોધો...',
      allCrops: 'બધા પાક',
      symptoms: 'સામાન્ય દેખાતા લક્ષણો',
      causes: 'સામાન્ય કારણો',
      riskFactors: 'વાતાવરણીય જોખમી પરિબળો',
      prevention: 'અટકાયતી પગલાં',
      expertHelp: 'ક્યારે નિષ્ણાતની મદદ લેવી',
      verifiedRefLabel: 'ચકાસાયેલ કૃષિ સંદર્ભ',
      localizedAdvisory: 'બહુભાષી કૃષિ સારાંશ',
      educationalNotice:
        'અહીં આપેલી માહિતી ખેડૂત શિક્ષણ માટે જાહેર કૃષિ સંદર્ભો પર આધારિત છે. તેમાં કોઈપણ રાસાયણિક દવાના ડોઝ સૂચવાતા નથી.',
    },
    assistant: {
      pageTitle: 'કૃષિત AI સહાયક',
      pageSubtitle: 'ગુજરાતી, હિન્દી અથવા અંગ્રેજીમાં પાક આરોગ્ય, પિયત અને સાવચેતી અંગે પ્રશ્નો પૂછો.',
      welcomeMessage:
        'નમસ્તે! હું કૃષિત AI સહાયક છું. પાંદડા પરના ડાઘા, આગોતરા અને પાછોતરા સુકારાનો તફાવત, જમીન અને પિયતની કાળજી અથવા તમારા અગાઉના સ્કેન વિશે પૂછો.',
      inputPlaceholder: 'તમારો ખેતી અથવા પાક આરોગ્યનો પ્રશ્ન લખો...',
      sendButton: 'મોકલો',
      thinkingText: 'માર્ગદર્શન તૈયાર થઈ રહ્યું છે...',
      contextScanLabel: 'અગાઉનું સ્કેન જોડો',
      noScanContext: 'સામાન્ય ખેતી પ્રશ્ન (સ્કેન જોડ્યા વિના)',
      suggestedLabel: 'ઉદાહરણ પ્રશ્નો',
      safetyNotice:
        'માત્ર શૈક્ષણિક માર્ગદર્શન. અપ્રમાણિત દવાઓના ડોઝ માટે હંમેશા સ્થાનિક કૃષિ નિષ્ણાત અથવા KVK નો સંપર્ક કરો.',
      clearChat: 'નવી વાતચીત',
      exampleQuestions: [
        'મારા ટામેટાના પાંદડા પર કાળા ડાઘા કેમ દેખાય છે?',
        'પાછોતરા સુકારા (Late Blight) ના મુખ્ય લક્ષણો શું છે?',
        'પાકના આરોગ્યની નિયમિત દેખરેખ કેવી રીતે રાખવી?',
        'આગોતરો સુકારો અને પાછોતરો સુકારો વચ્ચે શું તફાવત છે?',
      ],
    },
    weather: {
      pageTitle: 'હવામાન અને ખેતી માર્ગદર્શન',
      pageSubtitle: 'હવામાન આધારિત પાક સાવચેતી અને ખેતી આયોજન.',
      demoBannerTitle: 'ડેમો હવામાન મોડ — જીવંત ડેટા નથી',
      temperature: 'તાપમાન',
      humidity: 'ભેજનું પ્રમાણ',
      rainfall: 'વરસાદ (૨૪ કલાક)',
      windSpeed: 'પવનની ઝડપ',
      condition: 'હવામાન સ્થિતિ',
      guidanceTitle: 'હવામાન આધારિત પાક કાળજી સલાહ',
      configTitle: 'ભવિષ્યમાં લાઇવ હવામાન API જોડાણ',
      configBody:
        'કૃષિત AI ક્યારેય ખોટા લાઇવ હવામાન આંકડા બતાવતું નથી. લાઇવ હવામાન માટે સર્વરમાં WEATHER_API_KEY સેટ કરીને હવામાન પ્રોવાઇડર જોડી શકાય છે.',
    },
    reports: {
      pageTitle: 'અહેવાલો અને નિકાસ',
      pageSubtitle: 'પાક મુજબના આંકડા જુઓ, વ્યક્તિગત PDF અહેવાલ બનાવો અને CSV ડાઉનલોડ કરો.',
      summaryTitle: 'પાક આરોગ્ય સારાંશ અહેવાલ',
      cropStatsTitle: 'પાક મુજબ સ્કેન આંકડા',
      individualReportTitle: 'વ્યક્તિગત સ્કેન અહેવાલ પૂર્વદર્શન',
      selectScanLabel: 'સ્કેન રેકોર્ડ પસંદ કરો',
      downloadPdf: 'PDF અહેવાલ ડાઉનલોડ કરો',
      exportCsv: 'બધા સ્કેન CSV નિકાસ કરો',
      printReport: 'પ્રિન્ટ પૂર્વદર્શન',
      noScansAvailable: 'અહેવાલ માટે કોઈ સ્કેન ઉપલબ્ધ નથી.',
    },
    settings: {
      pageTitle: 'સેટિંગ્સ અને માળખું',
      pageSubtitle: 'થીમ, ભાષા પસંદગી, ડેમો પ્રોફાઇલ, ડેટા સ્ટોરેજ અને ભવિષ્યના ML મોડેલની માહિતી.',
      appearanceTitle: 'દેખાવ અને થીમ',
      languageTitle: 'પસંદગીની ભાષા',
      profileTitle: 'વપરાશકર્તા મોડ અને પ્રોફાઇલ',
      storageTitle: 'ડેટા સંગ્રહ સ્થિતિ',
      resetDemoButton: 'નમૂના ડેમો સ્કેન પુનઃસ્થાપિત કરો',
      resetDemoDone: 'નમૂના ડેમો સ્કેન પુનઃસ્થાપિત કરવામાં આવ્યા છે.',
      mlArchitectureTitle: 'AI સ્ક્રીનિંગ અને ભવિષ્યનું ML મોડેલ માળખું',
      mlArchitectureSubtitle:
        'Gemini દ્રશ્ય સ્ક્રીનિંગ અને ભવિષ્યના પ્રશિક્ષિત રોગ વર્ગીકરણ મોડેલ (MobileNetV2 / EfficientNetB0) સંપૂર્ણપણે અલગ રાખવામાં આવ્યા છે.',
    },
  },
  hi: {
    brandTagline: 'स्मार्ट खेती। स्वस्थ फसलें। बेहतर कल।',
    nav: {
      dashboard: 'डैशबोर्ड',
      scan: 'फसल स्कैन करें',
      history: 'स्कैन इतिहास',
      crops: 'फसल पुस्तकालय',
      diseases: 'रोग पुस्तकालय',
      assistant: 'AI कृषि सहायक',
      weather: 'मौसम एवं सलाह',
      reports: 'रिपोर्ट्स',
      settings: 'सेटिंग्स',
    },
    topbar: {
      searchPlaceholder: 'फसल, रोग या स्कैन आईडी खोजें...',
      searchNoResults: 'कोई मिलती-जुलती फसल, रोग या स्कैन नहीं मिला।',
      notifications: 'फसल सूचनाएँ',
      noAlerts: 'सत्यापन के लिए कोई लंबित सूचना नहीं।',
      themeLight: 'लाइट मोड',
      themeDark: 'डार्क मोड',
      demoUser: 'डेमो किसान प्रोफ़ाइल',
      demoModeLabel: 'डेमो मोड',
      languageLabel: 'भाषा',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
    },
    statuses: {
      'No obvious issue detected': 'कोई स्पष्ट समस्या नहीं दिखी',
      'Possible disease indicators': 'संभावित रोग के संकेत',
      'Needs further verification': 'अतिरिक्त सत्यापन आवश्यक',
      'Unable to determine': 'निर्धारित नहीं किया जा सका',
    },
    confidence: {
      Low: 'कम विश्वास',
      Moderate: 'मध्यम विश्वास',
      High: 'उच्च विश्वास',
      'Insufficient Evidence': 'अपर्याप्त साक्ष्य',
    },
    dashboard: {
      welcomeTitle: 'कृषित AI में आपका स्वागत है',
      welcomeSubtitle:
        'AI-आधारित फसल स्वास्थ्य जांच और कृषि जानकारी की मदद से अपनी फसलों को बेहतर ढंग से समझें।',
      startNewScan: 'नया फसल स्कैन शुरू करें',
      openAssistant: 'कृषि सहायक से पूछें',
      demoNoticeTitle: 'नमूना डेमो रिकॉर्ड शामिल हैं',
      demoNoticeBody:
        'प्रारंभिक रिकॉर्ड स्पष्ट रूप से डेमो डेटा के रूप में चिह्नित हैं ताकि आप तुरंत चार्ट और रिपोर्ट देख सकें। हर नया पत्ता स्कैन लाइव विश्लेषण के बाद लोकल डेटाबेस में सहेजा जाता है।',
      kpiTotalScans: 'कुल फसल स्कैन',
      kpiHealthyResults: 'स्पष्ट समस्या नहीं',
      kpiPotentialAlerts: 'संभावित रोग संकेत',
      kpiVerificationNeeded: 'सत्यापन आवश्यक / अस्पष्ट',
      chartActivityTitle: 'मासिक स्कैनिंग रुझान',
      chartDistributionTitle: 'जांच परिणाम वितरण',
      chartCropTitle: 'फसल श्रेणी के अनुसार स्कैन',
      recentActivityTitle: 'हाल की स्कैन गतिविधि',
      recentRecommendationsTitle: 'हाल की निवारक सिफारिशें',
      viewAllHistory: 'पूरा स्कैन इतिहास देखें',
      frequentCropsTitle: 'अधिक स्कैन की गई फसलें',
      cropHealthOverview: 'फसल स्वास्थ्य अवलोकन',
      scansUnit: 'स्कैन',
      demoTag: 'डेमो रिकॉर्ड',
      liveTag: 'लाइव AI स्कैन',
      kpiOfRecords: 'कुल रिकॉर्ड का',
      kpiPreliminaryFlags: 'प्रारंभिक दृश्य संकेत',
      kpiKvkReview: 'KVK सत्यापन अनुशंसित',
      countsSummary: '{live} लाइव · {demo} डेमो रिकॉर्ड',
    },
    scan: {
      pageTitle: 'AI फसल पत्ती जांच',
      pageSubtitle:
        'प्रारंभिक दृश्य अवलोकन और निवारक मार्गदर्शन के लिए किसी एक फसल की पत्ती का स्पष्ट फोटो अपलोड करें।',
      step1Title: '1. पत्ती की तस्वीर अपलोड करें',
      step2Title: '2. फसल चुनें',
      step3Title: '3. प्रारंभिक जांच परिणाम',
      dropzoneTitle: 'पत्ती का फोटो यहाँ खींचें या फ़ाइल चुनें',
      dropzoneHint: 'JPG, JPEG, PNG, WEBP (अधिकतम 5 MB)। अपलोड से पहले स्वतः अनुकूलित किया जाता है।',
      browseFiles: 'फोटो चुनें',
      loadSampleBtn: 'नमूना टमाटर पत्ती लोड करें',
      removeImage: 'हटाएँ',
      replaceImage: 'फोटो बदलें',
      selectCropLabel: 'फोटो में दिखाई गई फसल चुनें',
      extensibleNote: 'भविष्य में अतिरिक्त क्षेत्रीय फसलों और प्रशिक्षित मॉडल के लिए विस्तार योग्य।',
      analyzeButton: 'प्रारंभिक जांच चलाएँ',
      analyzingText: 'सर्वर-साइड Gemini Vision के माध्यम से पत्ती के लक्षणों की जांच की जा रही है...',
      scientificDisclaimerTitle: 'केवल प्रारंभिक दृश्य जांच',
      scientificDisclaimerBody:
        'कृषित AI केवल तस्वीर में दिखने वाले लक्षणों का प्रारंभिक अवलोकन प्रदान करता है। यह वैज्ञानिक प्रयोगशाला निदान नहीं है। किसी भी उपचार से पहले स्थानीय कृषि विज्ञान केंद्र (KVK) या कृषि विशेषज्ञ से पुष्टि अवश्य कराएँ।',
      resultTitle: 'जांच परिणाम',
      visualObservations: 'दृश्य अवलोकन',
      possibleCondition: 'संभावित स्थिति',
      confidenceCategory: 'गुणात्मक विश्वास स्तर',
      imageQuality: 'छवि उपयुक्तता',
      possibleSymptoms: 'प्रमुख लक्षण पैटर्न',
      recommendedNextSteps: 'सुझाए गए अगले कदम',
      screeningLimitations: 'जांच की सीमाएँ एवं अनिश्चितता',
      differentialNotes: 'समान दिखने वाली अन्य स्थितियाँ',
      expertVerificationNote:
        'किसी भी फसल सुरक्षा उपाय का चुनाव करने से पहले स्थानीय कृषि विज्ञान केंद्र (KVK) या योग्य कृषि विशेषज्ञ से पुष्टि करें।',
      askAssistantAboutScan: 'इस स्कैन के बारे में सहायक से पूछें',
      downloadPdfReport: 'PDF रिपोर्ट डाउनलोड करें',
      feedbackTitle: 'खेत सत्यापन प्रतिक्रिया दर्ज करें',
      feedbackPlaceholder: 'क्या यह जानकारी सहायक थी? विशेषज्ञ की टिप्पणी जोड़ें...',
      feedbackSubmit: 'प्रतिक्रिया सहेजें',
      feedbackSaved: 'इस स्कैन रिकॉर्ड के लिए प्रतिक्रिया सहेजी गई है।',
      emptyResultTitle: 'पत्ती की जांच के लिए तैयार',
      emptyResultBody:
        'दिन के उजाले में ली गई पत्ती की स्पष्ट तस्वीर अपलोड करें और टमाटर, आलू या शिमला मिर्च चुनें।',
      nonLeafNotice: 'अपलोड की गई छवि में फसल की पत्ती स्पष्ट नहीं दिखती। कृपया दिन के प्रकाश में एक पत्ती की फोटो लें।',
    },
    history: {
      pageTitle: 'स्कैन इतिहास',
      pageSubtitle: 'सहेजे गए फसल जांच रिकॉर्ड खोजें, फ़िल्टर करें, देखें या निर्यात करें।',
      searchPlaceholder: 'स्कैन आईडी, फसल या अवलोकन से खोजें...',
      allCrops: 'सभी फसलें',
      allStatuses: 'सभी स्थितियाँ',
      exportCsv: 'CSV निर्यात करें',
      scanId: 'स्कैन आईडी',
      dateTime: 'तिथि और समय',
      crop: 'फसल',
      result: 'प्रारंभिक परिणाम',
      status: 'स्थिति',
      actions: 'क्रियाएँ',
      openDetails: 'विवरण देखें',
      deleteScan: 'हटाएँ',
      emptyTitle: 'कोई मिलता-जुलता स्कैन नहीं मिला',
      emptyBody: 'फ़िल्टर बदलें या नया फसल स्कैन चलाकर रिकॉर्ड सहेजें।',
      storageLabel: 'डेटा संग्रहण माध्यम',
    },
    crops: {
      pageTitle: 'फसल पुस्तकालय',
      pageSubtitle: 'उगाने की परिस्थितियाँ, सिंचाई, मिट्टी की जानकारी और मौसमी देखभाल की संपूर्ण मार्गदर्शिका।',
      overview: 'फसल परिचय',
      growingConditions: 'उगाने की परिस्थितियाँ',
      watering: 'सिंचाई संबंधी ध्यान',
      soilInfo: 'मिट्टी की जानकारी',
      preventiveCare: 'निवारक देखभाल अभ्यास',
      seasonalNotes: 'मौसमी सावधानियाँ',
      relatedDiseases: 'संबंधित रोग प्रविष्टियाँ',
      viewInDiseaseLibrary: 'रोग पुस्तकालय में देखें',
    },
    diseases: {
      pageTitle: 'रोग पुस्तकालय',
      pageSubtitle: 'टमाटर, आलू और शिमला मिर्च की प्रमुख बीमारियों के लिए खोजने योग्य शैक्षिक संदर्भ।',
      searchPlaceholder: 'रोग का नाम, लक्षण या रोगजनक खोजें...',
      allCrops: 'सभी फसलें',
      symptoms: 'सामान्य दृश्य लक्षण',
      causes: 'सामान्य कारण',
      riskFactors: 'पर्यावरणीय जोखिम कारक',
      prevention: 'निवारक उपाय',
      expertHelp: 'विशेषज्ञ की सहायता कब लें',
      verifiedRefLabel: 'सत्यापित कृषि संदर्भ',
      localizedAdvisory: 'बहुभाषी कृषि सारांश',
      educationalNotice:
        'ये प्रविष्टियाँ किसान शिक्षा के लिए सत्यापित सार्वजनिक कृषि संदर्भों का सारांश हैं। इनमें रासायनिक दवा की खुराक नहीं दी जाती।',
    },
    assistant: {
      pageTitle: 'कृषित AI सहायक',
      pageSubtitle: 'हिन्दी, गुजराती या अंग्रेजी में फसल स्वास्थ्य, सिंचाई और स्कैन विवरण के बारे में प्रश्न पूछें।',
      welcomeMessage:
        'नमस्ते! मैं कृषित AI सहायक हूँ। पत्तियों के धब्बे, अगेती और पछेती झुलसा के अंतर, निवारक खेती या अपने किसी पिछले स्कैन के बारे में पूछें।',
      inputPlaceholder: 'अपना कृषि या फसल स्वास्थ्य प्रश्न लिखें...',
      sendButton: 'भेजें',
      thinkingText: 'मार्गदर्शन तैयार किया जा रहा है...',
      contextScanLabel: 'पिछला स्कैन संदर्भ जोड़ें',
      noScanContext: 'सामान्य खेती प्रश्न (कोई स्कैन संलग्न नहीं)',
      suggestedLabel: 'उदाहरण प्रश्न',
      safetyNotice:
        'केवल शैक्षिक सहायता। असत्यापित कीटनाशक खुराक से बचें—रासायनिक निर्णय के लिए स्थानीय कृषि विशेषज्ञ या KVK से परामर्श करें।',
      clearChat: 'नया सत्र',
      exampleQuestions: [
        'मेरे टमाटर की पत्तियों पर काले धब्बे क्यों दिखाई दे रहे हैं?',
        'पछेती झुलसा (Late Blight) के सामान्य लक्षण क्या हैं?',
        'मुझे फसल के स्वास्थ्य की निगरानी कैसे करनी चाहिए?',
        'अगेती झुलसा और पछेती झुलसा में क्या अंतर है?',
      ],
    },
    weather: {
      pageTitle: 'मौसम एवं खेती अंतर्दृष्टि',
      pageSubtitle: 'मौसम से जुड़ी फसल सतर्कता और खेत प्रबंधन मार्गदर्शन।',
      demoBannerTitle: 'डेमो मौसम मोड — लाइव डेटा नहीं',
      temperature: 'तापमान',
      humidity: 'सापेक्ष आर्द्रता',
      rainfall: 'वर्षा (24 घंटे)',
      windSpeed: 'हवा की गति',
      condition: 'मौसम स्थिति',
      guidanceTitle: 'मौसम आधारित निवारक फसल मार्गदर्शन',
      configTitle: 'भविष्य का लाइव मौसम API एकीकरण',
      configBody:
        'कृषित AI कभी भी काल्पनिक लाइव मौसम आंकड़े नहीं दिखाता। वास्तविक मौसम डेटा के लिए सर्वर में WEATHER_API_KEY कॉन्फ़िगर कर मौसम सेवा जोड़ें।',
    },
    reports: {
      pageTitle: 'रिपोर्ट्स और निर्यात',
      pageSubtitle: 'फसल-वार स्कैन सारांश देखें, व्यक्तिगत PDF रिपोर्ट डाउनलोड करें और CSV निर्यात करें।',
      summaryTitle: 'फसल स्वास्थ्य सारांश रिपोर्ट',
      cropStatsTitle: 'फसल-वार स्कैन आँकड़े',
      individualReportTitle: 'व्यक्तिगत स्कैन रिपोर्ट पूर्वावलोकन',
      selectScanLabel: 'स्कैन रिकॉर्ड चुनें',
      downloadPdf: 'PDF रिपोर्ट डाउनलोड करें',
      exportCsv: 'सभी स्कैन निर्यात करें (CSV)',
      printReport: 'प्रिंट पूर्वावलोकन',
      noScansAvailable: 'रिपोर्ट बनाने के लिए अभी कोई स्कैन उपलब्ध नहीं है।',
    },
    settings: {
      pageTitle: 'सेटिंग्स एवं वास्तुकला',
      pageSubtitle: 'थीम, भाषा प्राथमिकता, डेमो प्रोफ़ाइल, डेटा संग्रहण और भावी ML मॉडल रोडमैप प्रबंधित करें।',
      appearanceTitle: 'रूप और थीम',
      languageTitle: 'पसंदीदा भाषा',
      profileTitle: 'उपयोगकर्ता मोड और प्रोफ़ाइल',
      storageTitle: 'डेटा संग्रहण स्थिति',
      resetDemoButton: 'नमूना डेमो स्कैन पुनर्स्थापित करें',
      resetDemoDone: 'नमूना डेमो स्कैन सफलतापूर्वक पुनर्स्थापित किए गए।',
      mlArchitectureTitle: 'AI स्क्रीनिंग और भावी ML मॉडल संरचना',
      mlArchitectureSubtitle:
        'Gemini दृश्य स्क्रीनिंग को भविष्य के प्रशिक्षित फसल रोग वर्गीकरण मॉडल (MobileNetV2 / EfficientNetB0) से स्पष्ट रूप से अलग रखा गया है।',
    },
  },
};

export function getCropLocalizedName(cropId: string, lang: LanguageCode): string {
  const map: Record<string, Record<LanguageCode, string>> = {
    tomato: { en: 'Tomato', gu: 'ટામેટા', hi: 'टमाटर' },
    potato: { en: 'Potato', gu: 'બટાકા', hi: 'आलू' },
    bell_pepper: { en: 'Bell Pepper', gu: 'શિમલા મરચા', hi: 'शिमला मिर्च' },
  };
  return map[cropId]?.[lang] ?? cropId;
}

export function getDiseaseLocalizedName(diseaseName: string, lang: LanguageCode): string {
  if (lang === 'en') return diseaseName;
  const map: Record<string, Record<'gu' | 'hi', string>> = {
    Healthy: { gu: 'તંદુરસ્ત (Healthy)', hi: 'स्वस्थ (Healthy)' },
    'Early Blight': { gu: 'આગોતરો સુકારો (Early Blight)', hi: 'अगेती झुलसा (Early Blight)' },
    'Late Blight': { gu: 'પાછોતરો સુકારો (Late Blight)', hi: 'पछेती झुलसा (Late Blight)' },
    'Bacterial Spot': { gu: 'જીવાણુજન્ય ડાઘા (Bacterial Spot)', hi: 'जीवाणु धब्बा (Bacterial Spot)' },
    'Leaf Mold': { gu: 'પાંદડાની ફૂગ (Leaf Mold)', hi: 'पत्ती फफूंदी (Leaf Mold)' },
  };
  return map[diseaseName]?.[lang] ?? diseaseName;
}

