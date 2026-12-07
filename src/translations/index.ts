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
    searchPlaceholder: string;
    allCategories: string;
    backToLibrary: string;
    overview: string;
    growingSeason: string;
    growingConditions: string;
    climateRequirements: string;
    watering: string;
    soilInfo: string;
    commonPests: string;
    visibleSymptoms: string;
    preventiveCare: string;
    harvestingInfo: string;
    suitableFarming: string;
    seasonalNotes: string;
    referenceSources: string;
    relatedDiseases: string;
    relatedCrops: string;
    viewInDiseaseLibrary: string;
    viewCropDetails: string;
    noResults: string;
    modelDisclaimer: string;
  };
  diseases: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    allCrops: string;
    allCategories: string;
    symptoms: string;
    causes: string;
    riskFactors: string;
    spreadConditions: string;
    prevention: string;
    managementGuidance: string;
    expertHelp: string;
    verifiedRefLabel: string;
    localizedAdvisory: string;
    educationalNotice: string;
    relatedCropLabel: string;
    openCropGuide: string;
    relatedDiseasesTitle: string;
    noResults: string;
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
    followUpLabel: string;
    uncertaintyTitle: string;
    retryButton: string;
    historyTitle: string;
    newChat: string;
    clearChat: string;
    noHistory: string;
    safetyNotice: string;
    exampleQuestions: string[];
  };
  weather: {
    pageTitle: string;
    pageSubtitle: string;
    dataSourceLabel: string;
    lastUpdated: string;
    refreshButton: string;
    refreshing: string;
    detectLocation: string;
    detectingLocation: string;
    searchPlaceholder: string;
    searchNoResults: string;
    searchHint: string;
    savedLocationNote: string;
    permissionDeniedHint: string;
    temperature: string;
    feelsLike: string;
    humidity: string;
    rainfall: string;
    windSpeed: string;
    windDirection: string;
    cloudCover: string;
    sunrise: string;
    sunset: string;
    uvIndex: string;
    condition: string;
    hourlyTitle: string;
    hourlySubtitle: string;
    weeklyTitle: string;
    weeklySubtitle: string;
    dayColumn: string;
    conditionColumn: string;
    tempRangeColumn: string;
    rainChanceColumn: string;
    rainfallColumn: string;
    windColumn: string;
    insightsTitle: string;
    insightsSubtitle: string;
    modeledSoilTitle: string;
    modeledSoilBadge: string;
    cropSelectorTitle: string;
    cropSelectorSubtitle: string;
    selectCropLabel: string;
    suitabilityObservations: string;
    stressIndicators: string;
    rainfallConsiderations: string;
    irrigationConsiderations: string;
    monitoringSuggestions: string;
    thresholdsTitle: string;
    assistantTitle: string;
    assistantSubtitle: string;
    assistantPlaceholder: string;
    assistantSend: string;
    assistantClear: string;
    assistantThinking: string;
    assistantSafetyNote: string;
    assistantStarterQuestions: string[];
    errorTitle: string;
    retryButton: string;
    dashboardWidgetTitle: string;
    openFullWeather: string;
    next24hRain: string;
    nowLabel: string;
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
      pageSubtitle:
        'Searchable agronomy library covering 24 cereals, pulses, vegetables, fruits, and cash crops with verified ICAR and KVK references.',
      searchPlaceholder: 'Search crops by name, scientific name, season, or pest...',
      allCategories: 'All Categories',
      backToLibrary: 'All Crops',
      overview: 'Crop Overview',
      growingSeason: 'Growing Season',
      growingConditions: 'Growing Conditions',
      climateRequirements: 'Climate Requirements',
      watering: 'Water Requirements',
      soilInfo: 'Soil Requirements',
      commonPests: 'Common Pests',
      visibleSymptoms: 'Key Visible Symptoms to Scout',
      preventiveCare: 'General Prevention Practices',
      harvestingInfo: 'Harvesting Information',
      suitableFarming: 'Suitable Farming Conditions',
      seasonalNotes: 'Seasonal Considerations',
      referenceSources: 'Reliable Reference Sources',
      relatedDiseases: 'Common Diseases & Library Entries',
      relatedCrops: 'Related Crops in This Category',
      viewInDiseaseLibrary: 'Open Disease Details',
      viewCropDetails: 'View Crop Guide',
      noResults: 'No crops match your current search or category filter.',
      modelDisclaimer:
        'Reference Guide Only: Krishit AI does not claim validated disease-detection ML models for all 24 crops. Preliminary leaf screening currently supports Tomato, Potato, and Bell Pepper only.',
    },
    diseases: {
      pageTitle: 'Disease Library',
      pageSubtitle:
        'Verified agricultural reference covering major diseases across all 24 crops in Cereals, Pulses, Vegetables, Fruits, and Cash Crops.',
      searchPlaceholder: 'Search by disease name, crop, causal organism, or symptom...',
      allCrops: 'All Crops',
      allCategories: 'All Categories',
      symptoms: 'Visible Symptoms',
      causes: 'General Causes',
      riskFactors: 'Common Risk Factors',
      spreadConditions: 'Spread Conditions',
      prevention: 'Preventive Measures',
      managementGuidance: 'General Management Guidance',
      expertHelp: 'When to Seek Expert Verification',
      verifiedRefLabel: 'Verified Agricultural Reference',
      localizedAdvisory: 'Multilingual Extension Summary',
      educationalNotice:
        'Entries summarize verified ICAR, KVK, and agricultural university extension publications for farmer education. Krishit AI never invents chemical dosages—consult a local KVK or agronomist for field treatments.',
      relatedCropLabel: 'Affected Crop Guide',
      openCropGuide: 'View Crop Guide',
      relatedDiseasesTitle: 'Related Disease Suggestions',
      noResults: 'No matching disease entries found. Try clearing your filters.',
    },
    assistant: {
      pageTitle: 'Krishit AI Assistant',
      pageSubtitle:
        'Ask about crops, plant diseases, soil health, irrigation, pests, or previous scans in English, Gujarati, or Hindi.',
      welcomeMessage:
        'Namaste! I am Krishit AI Assistant. Ask me about crop health, yellow leaves, early blight, rice diseases, soil improvement, irrigation, or attach a previous scan to discuss its observations.',
      inputPlaceholder: 'Ask a crop health, soil, pest, or farming question...',
      sendButton: 'Send',
      thinkingText: 'Krishit AI Assistant is preparing guidance...',
      contextScanLabel: 'Attach Scan Context',
      noScanContext: 'General farming question (no scan attached)',
      suggestedLabel: 'Suggested Starter Questions',
      followUpLabel: 'Suggested Follow-up Questions',
      uncertaintyTitle: 'Uncertainty & Expert Verification Note',
      retryButton: 'Retry Last Question',
      historyTitle: 'Conversation History',
      newChat: 'New Chat',
      clearChat: 'Clear Chat',
      noHistory: 'Your recent chat sessions will appear here.',
      safetyNotice:
        'Educational assistance only. Krishit AI does not invent pesticide dosages or guaranteed diagnoses—verify field issues with a local KVK or licensed agronomist.',
      exampleQuestions: [
        'How can I improve tomato plant health?',
        'What causes yellow leaves?',
        'How do I identify early blight?',
        'What are common rice diseases?',
        'How can I improve soil health?',
      ],
    },
    weather: {
      pageTitle: 'Live Weather & Agricultural Insights',
      pageSubtitle:
        'Real-time Open-Meteo forecasts, 24-hour & 7-day outlooks, rule-based crop advisories, and weather-grounded AI guidance.',
      dataSourceLabel: 'Data source: Open-Meteo',
      lastUpdated: 'Last updated',
      refreshButton: 'Refresh',
      refreshing: 'Refreshing...',
      detectLocation: 'Use My Location',
      detectingLocation: 'Detecting...',
      searchPlaceholder: 'Search city, town, or district (e.g. Anand, Pune, Surat)...',
      searchNoResults: 'No matching locations found. Try a nearby city or district name.',
      searchHint: 'Saved automatically for future visits.',
      savedLocationNote: 'Saved location',
      permissionDeniedHint: 'Location permission was declined. Use the city search box above to choose your farm location.',
      temperature: 'Temperature',
      feelsLike: 'Feels like',
      humidity: 'Relative Humidity',
      rainfall: 'Rainfall',
      windSpeed: 'Wind Speed',
      windDirection: 'Wind Direction',
      cloudCover: 'Cloud Cover',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      uvIndex: 'UV Index',
      condition: 'Condition',
      hourlyTitle: 'Next 24 Hours Forecast',
      hourlySubtitle: 'Hourly temperature, weather condition, rain probability, and expected rainfall.',
      weeklyTitle: '7-Day Weather Outlook',
      weeklySubtitle: 'Daily temperature range, precipitation probability, total rainfall, and peak wind speed.',
      dayColumn: 'Day & Date',
      conditionColumn: 'Condition',
      tempRangeColumn: 'Min / Max',
      rainChanceColumn: 'Rain Prob.',
      rainfallColumn: 'Rainfall',
      windColumn: 'Max Wind',
      insightsTitle: 'Agricultural Weather Intelligence',
      insightsSubtitle:
        'Rule-based field guidance derived directly from live Open-Meteo atmospheric variables and modeled surface soil data.',
      modeledSoilTitle: 'Modeled Surface Soil Estimates',
      modeledSoilBadge: 'Model Estimate · Not Field Sensor',
      cropSelectorTitle: 'Crop-Specific Weather Insights',
      cropSelectorSubtitle:
        'Select a crop to evaluate current and 24-hour weather against ICAR/FAO temperature, humidity, and rainfall thresholds.',
      selectCropLabel: 'Select crop for weather analysis',
      suitabilityObservations: 'Weather Suitability Observations',
      stressIndicators: 'Potential Environmental Stress Indicators',
      rainfallConsiderations: 'Rainfall Considerations',
      irrigationConsiderations: 'General Irrigation Considerations',
      monitoringSuggestions: 'Preventive Monitoring Suggestions',
      thresholdsTitle: 'Agronomic Thresholds Used',
      assistantTitle: 'AI Weather & Crop Assistant',
      assistantSubtitle:
        'Ask about today’s live weather, rainfall timing, humidity, or weekly field planning in English, Gujarati, or Hindi.',
      assistantPlaceholder: 'Ask about this location’s weather and crop care...',
      assistantSend: 'Ask',
      assistantClear: 'Clear',
      assistantThinking: 'Reviewing live Open-Meteo forecast for your question...',
      assistantSafetyNote:
        'Grounded in live Open-Meteo data shown on this page. Forecasts carry uncertainty and never substitute for field inspection or KVK verification.',
      assistantStarterQuestions: [
        'Will rain affect my crop today?',
        "Is today's humidity favourable for fungal disease development?",
        'Should I monitor my tomato plants after this weather?',
        "Explain this week's weather in Gujarati.",
      ],
      errorTitle: 'Unable to Load Live Weather',
      retryButton: 'Retry Weather Fetch',
      dashboardWidgetTitle: 'Live Field Weather',
      openFullWeather: 'Open Weather & Insights',
      next24hRain: '24h Rain Chance',
      nowLabel: 'Now',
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
      pageSubtitle:
        'અનાજ, કઠોળ, શાકભાજી, ફળો અને રોકડિયા પાકો સહિત ૨૪ પાકોની વ્યવસ્થિત અને ચકાસાયેલ ખેતી માર્ગદર્શિકા.',
      searchPlaceholder: 'પાકનું નામ, વૈજ્ઞાનિક નામ, મોસમ અથવા જીવાત શોધો...',
      allCategories: 'બધી શ્રેણીઓ',
      backToLibrary: 'બધા પાક',
      overview: 'પાક પરિચય',
      growingSeason: 'વાવેતરની મોસમ',
      growingConditions: 'અનુકૂળ હવામાન અને વાતાવરણ',
      climateRequirements: 'આબોહવાની જરૂરિયાત',
      watering: 'પિયતની જરૂરિયાત',
      soilInfo: 'જમીનની જરૂરિયાત',
      commonPests: 'સામાન્ય જીવાતો',
      visibleSymptoms: 'તપાસવા માટેના મુખ્ય લક્ષણો',
      preventiveCare: 'સામાન્ય સાવચેતીના પગલાં',
      harvestingInfo: 'કાપણી અને લણણીની માહિતી',
      suitableFarming: 'અનુકૂળ ખેતી પદ્ધતિ',
      seasonalNotes: 'મોસમી ધ્યાન રાખવાની બાબતો',
      referenceSources: 'વિશ્વસનીય સંદર્ભ સ્ત્રોતો',
      relatedDiseases: 'સામાન્ય રોગો અને સંદર્ભ માહિતી',
      relatedCrops: 'આ શ્રેણીના અન્ય સંબંધિત પાક',
      viewInDiseaseLibrary: 'રોગની વિગતો જુઓ',
      viewCropDetails: 'પાક માર્ગદર્શિકા જુઓ',
      noResults: 'તમારી શોધ અથવા શ્રેણી મુજબ કોઈ પાક મળ્યો નથી.',
      modelDisclaimer:
        'માત્ર સંદર્ભ માર્ગદર્શિકા: કૃષિત AI બધા ૨૪ પાકો માટે પ્રમાણિત રોગ નિદાન ML મોડેલનો દાવો કરતું નથી. પાંદડાની પ્રાથમિક AI તપાસ હાલમાં ટામેટા, બટાકા અને શિમલા મરચા માટે ઉપલબ્ધ છે.',
    },
    diseases: {
      pageTitle: 'રોગ માહિતી કોષ',
      pageSubtitle:
        'અનાજ, કઠોળ, શાકભાજી, ફળો અને રોકડિયા પાકોના મુખ્ય રોગો માટે ચકાસાયેલ કૃષિ સંદર્ભ.',
      searchPlaceholder: 'રોગનું નામ, પાક, રોગકારક અથવા લક્ષણ શોધો...',
      allCrops: 'બધા પાક',
      allCategories: 'બધી શ્રેણીઓ',
      symptoms: 'દેખાતા લક્ષણો',
      causes: 'સામાન્ય કારણો',
      riskFactors: 'સામાન્ય જોખમી પરિબળો',
      spreadConditions: 'ફેલાવાની પરિસ્થિતિઓ',
      prevention: 'અટકાયતી પગલાં',
      managementGuidance: 'સામાન્ય વ્યવસ્થાપન માર્ગદર્શન',
      expertHelp: 'ક્યારે નિષ્ણાતની ચકાસણી કરાવવી',
      verifiedRefLabel: 'ચકાસાયેલ કૃષિ સંદર્ભ',
      localizedAdvisory: 'બહુભાષી કૃષિ સારાંશ',
      educationalNotice:
        'અહીં આપેલી માહિતી ખેડૂત શિક્ષણ માટે ICAR, KVK અને કૃષિ યુનિવર્સિટીના સંદર્ભો પર આધારિત છે. તેમાં કોઈપણ રાસાયણિક દવાના ડોઝ સૂચવાતા નથી.',
      relatedCropLabel: 'અસરગ્રસ્ત પાકની માર્ગદર્શિકા',
      openCropGuide: 'પાક માર્ગદર્શિકા ખોલો',
      relatedDiseasesTitle: 'સંબંધિત અન્ય રોગો',
      noResults: 'કોઈ મેળ ખાતો રોગ મળ્યો નથી. ફિલ્ટર બદલીને ફરી પ્રયાસ કરો.',
    },
    assistant: {
      pageTitle: 'કૃષિત AI સહાયક',
      pageSubtitle:
        'ગુજરાતી, હિન્દી અથવા અંગ્રેજીમાં પાક આરોગ્ય, રોગો, જમીન, પિયત અને જીવાત વિશે પ્રશ્નો પૂછો.',
      welcomeMessage:
        'નમસ્તે! હું કૃષિત AI સહાયક છું. ટામેટાની તંદુરસ્તી, પીળા પાંદડા, આગોતરો સુકારો, ડાંગરના રોગો, જમીનની ફળદ્રુપતા અથવા તમારા અગાઉના સ્કેન વિશે પૂછો.',
      inputPlaceholder: 'પાક આરોગ્ય, જમીન, પિયત અથવા ખેતીનો પ્રશ્ન લખો...',
      sendButton: 'મોકલો',
      thinkingText: 'કૃષિત AI સહાયક માર્ગદર્શન તૈયાર કરી રહ્યું છે...',
      contextScanLabel: 'અગાઉનું સ્કેન જોડો',
      noScanContext: 'સામાન્ય ખેતી પ્રશ્ન (સ્કેન જોડ્યા વિના)',
      suggestedLabel: 'સૂચવેલા પ્રારંભિક પ્રશ્નો',
      followUpLabel: 'સંબંધિત આગળના પ્રશ્નો',
      uncertaintyTitle: 'અનિશ્ચિતતા અને નિષ્ણાત ચકાસણી નોંધ',
      retryButton: 'ફરી પ્રયાસ કરો',
      historyTitle: 'વાતચીતનો ઇતિહાસ',
      newChat: 'નવી વાતચીત',
      clearChat: 'ચેટ સાફ કરો',
      noHistory: 'તમારી તાજેતરની વાતચીતો અહીં દેખાશે.',
      safetyNotice:
        'માત્ર શૈક્ષણિક માર્ગદર્શન. કૃષિત AI અપ્રમાણિત દવાના ડોઝ સૂચવતું નથી—ખેતરના નિર્ણય માટે સ્થાનિક KVK અથવા કૃષિ નિષ્ણાતની સલાહ લો.',
      exampleQuestions: [
        'હું ટામેટાના છોડની તંદુરસ્તી કેવી રીતે સુધારી શકું?',
        'પાંદડા પીળા પડવાના મુખ્ય કારણો શું છે?',
        'આગોતરો સુકારો (Early Blight) કેવી રીતે ઓળખવો?',
        'ડાંગરના સામાન્ય રોગો કયા છે?',
        'હું જમીનની ફળદ્રુપતા અને આરોગ્ય કેવી રીતે સુધારી શકું?',
      ],
    },
    weather: {
      pageTitle: 'જીવંત હવામાન અને કૃષિ માર્ગદર્શન',
      pageSubtitle:
        'Open-Meteo દ્વારા જીવંત હવામાન, ૨૪ કલાક અને ૭ દિવસની આગાહી, પાક મુજબ સલાહ અને AI હવામાન સહાયક.',
      dataSourceLabel: 'ડેટા સ્ત્રોત: Open-Meteo',
      lastUpdated: 'છેલ્લે અપડેટ',
      refreshButton: 'તાજું કરો',
      refreshing: 'અપડેટ થઈ રહ્યું છે...',
      detectLocation: 'મારું સ્થાન શોધો',
      detectingLocation: 'સ્થાન શોધી રહ્યા છીએ...',
      searchPlaceholder: 'શહેર અથવા જિલ્લો શોધો (જેમ કે Anand, Surat, Rajkot)...',
      searchNoResults: 'કોઈ મેળ ખાતું સ્થાન મળ્યું નથી. નજીકના શહેરનું નામ લખો.',
      searchHint: 'ભવિષ્યની મુલાકાત માટે સ્થાન આપમેળે સાચવવામાં આવે છે.',
      savedLocationNote: 'સાચવેલ સ્થાન',
      permissionDeniedHint: 'સ્થાન પરવાનગી નામંજૂર થઈ છે. ઉપરના સર્ચ બોક્સમાંથી તમારું શહેર પસંદ કરો.',
      temperature: 'તાપમાન',
      feelsLike: 'અનુભવાતું તાપમાન',
      humidity: 'સાપેક્ષ ભેજ',
      rainfall: 'વરસાદ',
      windSpeed: 'પવનની ઝડપ',
      windDirection: 'પવનની દિશા',
      cloudCover: 'વાદળ આવરણ',
      sunrise: 'સૂર્યોદય',
      sunset: 'સૂર્યાસ્ત',
      uvIndex: 'UV ઇન્ડેક્સ',
      condition: 'હવામાન સ્થિતિ',
      hourlyTitle: 'આગામી ૨૪ કલાકની આગાહી',
      hourlySubtitle: 'કલાક મુજબ તાપમાન, હવામાન, વરસાદની શક્યતા અને અંદાજિત વરસાદ.',
      weeklyTitle: '૭ દિવસની હવામાન આગાહી',
      weeklySubtitle: 'દૈનિક ન્યૂનતમ/મહત્તમ તાપમાન, વરસાદની સંભાવના, કુલ વરસાદ અને પવનની ઝડપ.',
      dayColumn: 'દિવસ અને તારીખ',
      conditionColumn: 'સ્થિતિ',
      tempRangeColumn: 'ન્યૂનતમ / મહત્તમ',
      rainChanceColumn: 'વરસાદ શક્યતા',
      rainfallColumn: 'વરસાદ',
      windColumn: 'મહત્તમ પવન',
      insightsTitle: 'કૃષિ હવામાન વિશ્લેષણ',
      insightsSubtitle:
        'જીવંત Open-Meteo આંકડા અને મોડેલ આધારિત જમીન માહિતી પરથી તૈયાર નિયમ-આધારિત ખેતી સલાહ.',
      modeledSoilTitle: 'મોડેલ આધારિત સપાટી જમીન અંદાજ',
      modeledSoilBadge: 'મોડેલ અંદાજ · ખેતર સેન્સર નથી',
      cropSelectorTitle: 'પાક મુજબ હવામાન સલાહ',
      cropSelectorSubtitle:
        'ICAR/FAO તાપમાન, ભેજ અને વરસાદના ધોરણો મુજબ આજના હવામાનની અસર જાણવા પાક પસંદ કરો.',
      selectCropLabel: 'હવામાન વિશ્લેષણ માટે પાક પસંદ કરો',
      suitabilityObservations: 'હવામાન અનુકૂળતા અવલોકનો',
      stressIndicators: 'સંભવિત પર્યાવરણીય તાણના સંકેતો',
      rainfallConsiderations: 'વરસાદ સંબંધિત બાબતો',
      irrigationConsiderations: 'સામાન્ય પિયત માર્ગદર્શન',
      monitoringSuggestions: 'સાવચેતી તપાસ સૂચનો',
      thresholdsTitle: 'ઉપયોગમાં લેવાયેલા કૃષિ માપદંડો',
      assistantTitle: 'AI હવામાન અને પાક સહાયક',
      assistantSubtitle:
        'આજના જીવંત હવામાન, વરસાદ, ભેજ અથવા સાપ્તાહિક આયોજન વિશે ગુજરાતી, હિન્દી કે અંગ્રેજીમાં પૂછો.',
      assistantPlaceholder: 'આજના હવામાન અને પાક કાળજી વિશે પ્રશ્ન લખો...',
      assistantSend: 'પૂછો',
      assistantClear: 'સાફ કરો',
      assistantThinking: 'તમારા પ્રશ્ન માટે જીવંત Open-Meteo હવામાન ચકાસી રહ્યા છીએ...',
      assistantSafetyNote:
        'આ પેજ પર દર્શાવેલ જીવંત Open-Meteo ડેટા પર આધારિત. આગાહીમાં ફેરફાર શક્ય છે; ખેતરના નિર્ણય માટે KVK ની સલાહ લો.',
      assistantStarterQuestions: [
        'શું આજના વરસાદથી મારા પાક પર અસર થશે?',
        'શું આજનો ભેજ ફૂગજન્ય રોગોના વિકાસ માટે અનુકૂળ છે?',
        'આ હવામાન પછી મારે ટામેટાના છોડની તપાસ કરવી જોઈએ?',
        'આ અઠવાડિયાનું હવામાન ગુજરાતીમાં સમજાવો.',
      ],
      errorTitle: 'જીવંત હવામાન લોડ થઈ શક્યું નથી',
      retryButton: 'ફરી પ્રયાસ કરો',
      dashboardWidgetTitle: 'જીવંત ખેતર હવામાન',
      openFullWeather: 'સંપૂર્ણ હવામાન જુઓ',
      next24hRain: '૨૪ કલાક વરસાદ શક્યતા',
      nowLabel: 'અત્યારે',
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
      pageSubtitle:
        'अनाज, दलहन, सब्जियाँ, फल और नकदी फसलों सहित 24 फसलों की सत्यापित कृषि मार्गदर्शिका।',
      searchPlaceholder: 'फसल का नाम, वैज्ञानिक नाम, मौसम या कीट खोजें...',
      allCategories: 'सभी श्रेणियाँ',
      backToLibrary: 'सभी फसलें',
      overview: 'फसल परिचय',
      growingSeason: 'बुवाई का मौसम',
      growingConditions: 'उगाने की परिस्थितियाँ',
      climateRequirements: 'जलवायु आवश्यकताएँ',
      watering: 'सिंचाई की आवश्यकता',
      soilInfo: 'मिट्टी की आवश्यकताएँ',
      commonPests: 'प्रमुख कीट',
      visibleSymptoms: 'निगरानी के लिए प्रमुख लक्षण',
      preventiveCare: 'सामान्य निवारक अभ्यास',
      harvestingInfo: 'कटाई एवं तुड़ाई की जानकारी',
      suitableFarming: 'उपयुक्त खेती परिस्थितियाँ',
      seasonalNotes: 'मौसमी सावधानियाँ',
      referenceSources: 'विश्वसनीय संदर्भ स्रोत',
      relatedDiseases: 'प्रमुख रोग एवं संदर्भ प्रविष्टियाँ',
      relatedCrops: 'इस श्रेणी की अन्य संबंधित फसलें',
      viewInDiseaseLibrary: 'रोग विवरण देखें',
      viewCropDetails: 'फसल गाइड देखें',
      noResults: 'आपकी खोज या श्रेणी के अनुसार कोई फसल नहीं मिली।',
      modelDisclaimer:
        'केवल संदर्भ मार्गदर्शिका: कृषित AI सभी 24 फसलों के लिए सत्यापित रोग पहचान ML मॉडल का दावा नहीं करता। प्रारंभिक पत्ती जांच वर्तमान में टमाटर, आलू और शिमला मिर्च के लिए उपलब्ध है।',
    },
    diseases: {
      pageTitle: 'रोग पुस्तकालय',
      pageSubtitle:
        'अनाज, दलहन, सब्जियाँ, फल और नकदी फसलों की 24 फसलों के प्रमुख रोगों का सत्यापित कृषि संदर्भ।',
      searchPlaceholder: 'रोग का नाम, फसल, रोगजनक या लक्षण खोजें...',
      allCrops: 'सभी फसलें',
      allCategories: 'सभी श्रेणियाँ',
      symptoms: 'दृश्य लक्षण',
      causes: 'सामान्य कारण',
      riskFactors: 'सामान्य जोखिम कारक',
      spreadConditions: 'रोग फैलने की परिस्थितियाँ',
      prevention: 'निवारक उपाय',
      managementGuidance: 'सामान्य प्रबंधन मार्गदर्शन',
      expertHelp: 'विशेषज्ञ सत्यापन कब कराएँ',
      verifiedRefLabel: 'सत्यापित कृषि संदर्भ',
      localizedAdvisory: 'बहुभाषी कृषि सारांश',
      educationalNotice:
        'ये प्रविष्टियाँ किसान शिक्षा के लिए ICAR, KVK और कृषि विश्वविद्यालयों के सत्यापित संदर्भों का सारांश हैं। इनमें रासायनिक दवा की खुराक नहीं दी जाती।',
      relatedCropLabel: 'प्रभावित फसल मार्गदर्शिका',
      openCropGuide: 'फसल गाइड खोलें',
      relatedDiseasesTitle: 'संबंधित अन्य रोग',
      noResults: 'कोई मिलता-जुलता रोग नहीं मिला। कृपया फ़िल्टर बदलकर पुनः प्रयास करें।',
    },
    assistant: {
      pageTitle: 'कृषित AI सहायक',
      pageSubtitle:
        'हिन्दी, गुजराती या अंग्रेजी में फसलों, रोगों, मिट्टी, सिंचाई, कीटों या पिछले स्कैन के बारे में पूछें।',
      welcomeMessage:
        'नमस्ते! मैं कृषित AI सहायक हूँ। टमाटर के पौधे की देखभाल, पीली पत्तियाँ, अगेती झुलसा, धान के रोग, मिट्टी के स्वास्थ्य या अपने पिछले स्कैन के बारे में पूछें।',
      inputPlaceholder: 'फसल स्वास्थ्य, मिट्टी, सिंचाई या खेती का प्रश्न लिखें...',
      sendButton: 'भेजें',
      thinkingText: 'कृषित AI सहायक मार्गदर्शन तैयार कर रहा है...',
      contextScanLabel: 'पिछला स्कैन संदर्भ जोड़ें',
      noScanContext: 'सामान्य खेती प्रश्न (कोई स्कैन संलग्न नहीं)',
      suggestedLabel: 'सुझाए गए शुरुआती प्रश्न',
      followUpLabel: 'सुझाए गए अगले प्रश्न',
      uncertaintyTitle: 'अनिश्चितता एवं विशेषज्ञ सत्यापन नोट',
      retryButton: 'पुनः प्रयास करें',
      historyTitle: 'वार्तालाप इतिहास',
      newChat: 'नई बातचीत',
      clearChat: 'चैट साफ़ करें',
      noHistory: 'आपकी हाल की बातचीत यहाँ दिखाई देगी।',
      safetyNotice:
        'केवल शैक्षिक सहायता। कृषित AI असत्यापित कीटनाशक खुराक नहीं बताता—खेत के निर्णय के लिए स्थानीय KVK या कृषि विशेषज्ञ से परामर्श करें।',
      exampleQuestions: [
        'मैं टमाटर के पौधे का स्वास्थ्य कैसे सुधार सकता हूँ?',
        'पत्तियों के पीले पड़ने के मुख्य कारण क्या हैं?',
        'मैं अगेती झुलसा (Early Blight) की पहचान कैसे करूँ?',
        'धान की सामान्य बीमारियाँ कौन-सी हैं?',
        'मैं मिट्टी के स्वास्थ्य में सुधार कैसे कर सकता हूँ?',
      ],
    },
    weather: {
      pageTitle: 'लाइव मौसम एवं कृषि अंतर्दृष्टि',
      pageSubtitle:
        'Open-Meteo से वास्तविक समय का मौसम, 24 घंटे व 7 दिन का पूर्वानुमान, फसल-वार सलाह और AI मौसम सहायक।',
      dataSourceLabel: 'डेटा स्रोत: Open-Meteo',
      lastUpdated: 'अंतिम अपडेट',
      refreshButton: 'रिफ्रेश करें',
      refreshing: 'अपडेट हो रहा है...',
      detectLocation: 'मेरा स्थान पता करें',
      detectingLocation: 'स्थान खोज रहे हैं...',
      searchPlaceholder: 'शहर या जिला खोजें (जैसे Anand, Pune, Nashik)...',
      searchNoResults: 'कोई मिलता-जुलता स्थान नहीं मिला। किसी नजदीकी शहर का नाम लिखें।',
      searchHint: 'भविष्य के लिए चयनित स्थान स्वतः सहेजा जाता है।',
      savedLocationNote: 'सहेजा गया स्थान',
      permissionDeniedHint: 'लोकेशन अनुमति अस्वीकार की गई। ऊपर शहर खोज बॉक्स से अपना स्थान चुनें।',
      temperature: 'तापमान',
      feelsLike: 'महसूस तापमान',
      humidity: 'सापेक्ष आर्द्रता',
      rainfall: 'वर्षा',
      windSpeed: 'हवा की गति',
      windDirection: 'हवा की दिशा',
      cloudCover: 'बादल आवरण',
      sunrise: 'सूर्योदय',
      sunset: 'सूर्यास्त',
      uvIndex: 'UV इंडेक्स',
      condition: 'मौसम स्थिति',
      hourlyTitle: 'अगले 24 घंटों का पूर्वानुमान',
      hourlySubtitle: 'प्रति घंटे तापमान, मौसम स्थिति, बारिश की संभावना और अनुमानित वर्षा।',
      weeklyTitle: '7-दिवसीय मौसम पूर्वानुमान',
      weeklySubtitle: 'दैनिक न्यूनतम/अधिकतम तापमान, वर्षा संभावना, कुल वर्षा और अधिकतम हवा की गति।',
      dayColumn: 'दिन और तारीख',
      conditionColumn: 'स्थिति',
      tempRangeColumn: 'न्यूनतम / अधिकतम',
      rainChanceColumn: 'वर्षा संभावना',
      rainfallColumn: 'वर्षा',
      windColumn: 'अधिकतम हवा',
      insightsTitle: 'कृषि मौसम विश्लेषण',
      insightsSubtitle:
        'लाइव Open-Meteo आंकड़ों और मॉडल आधारित सतही मिट्टी अनुमान पर आधारित नियम-आधारित खेती सलाह।',
      modeledSoilTitle: 'मॉडल आधारित सतही मिट्टी अनुमान',
      modeledSoilBadge: 'मॉडल अनुमान · खेत सेंसर नहीं',
      cropSelectorTitle: 'फसल-विशिष्ट मौसम अंतर्दृष्टि',
      cropSelectorSubtitle:
        'ICAR/FAO तापमान, आर्द्रता और वर्षा मानकों के अनुसार मौसम का मूल्यांकन करने के लिए फसल चुनें।',
      selectCropLabel: 'मौसम विश्लेषण के लिए फसल चुनें',
      suitabilityObservations: 'मौसम उपयुक्तता अवलोकन',
      stressIndicators: 'संभावित पर्यावरणीय तनाव संकेत',
      rainfallConsiderations: 'वर्षा संबंधी विचार',
      irrigationConsiderations: 'सामान्य सिंचाई मार्गदर्शन',
      monitoringSuggestions: 'निवारक निगरानी सुझाव',
      thresholdsTitle: 'प्रयुक्त कृषि मानक',
      assistantTitle: 'AI मौसम एवं फसल सहायक',
      assistantSubtitle:
        'आज के लाइव मौसम, बारिश, आर्द्रता या साप्ताहिक योजना के बारे में हिन्दी, गुजराती या अंग्रेजी में पूछें।',
      assistantPlaceholder: 'इस स्थान के मौसम और फसल देखभाल के बारे में पूछें...',
      assistantSend: 'पूछें',
      assistantClear: 'साफ़ करें',
      assistantThinking: 'आपके प्रश्न के लिए लाइव Open-Meteo डेटा की समीक्षा कर रहे हैं...',
      assistantSafetyNote:
        'इस पेज पर दिखाए गए लाइव Open-Meteo डेटा पर आधारित। मौसम पूर्वानुमान बदल सकते हैं; खेत के निर्णय के लिए KVK से सलाह लें।',
      assistantStarterQuestions: [
        'क्या आज बारिश से मेरी फसल प्रभावित होगी?',
        'क्या आज की नमी फफूंद रोगों के विकास के लिए अनुकूल है?',
        'इस मौसम के बाद क्या मुझे टमाटर के पौधों की निगरानी करनी चाहिए?',
        'इस सप्ताह का मौसम हिन्दी में समझाएँ।',
      ],
      errorTitle: 'लाइव मौसम लोड नहीं हो सका',
      retryButton: 'पुनः प्रयास करें',
      dashboardWidgetTitle: 'लाइव खेत मौसम',
      openFullWeather: 'मौसम एवं सलाह खोलें',
      next24hRain: '24 घंटे बारिश संभावना',
      nowLabel: 'अभी',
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

export function getCategoryLocalizedName(category: string, lang: LanguageCode): string {
  const map: Record<string, Record<LanguageCode, string>> = {
    Cereals: { en: 'Cereals', gu: 'અનાજ', hi: 'अनाज' },
    Pulses: { en: 'Pulses', gu: 'કઠોળ', hi: 'दलहन' },
    Vegetables: { en: 'Vegetables', gu: 'શાકભાજી', hi: 'सब्जियाँ' },
    Fruits: { en: 'Fruits', gu: 'ફળો', hi: 'फल' },
    'Cash Crops': { en: 'Cash Crops', gu: 'રોકડિયા પાક', hi: 'नकदी फसलें' },
  };
  return map[category]?.[lang] ?? category;
}

export function getCropLocalizedName(cropId: string, lang: LanguageCode): string {
  const map: Record<string, Record<LanguageCode, string>> = {
    rice: { en: 'Rice', gu: 'ડાંગર (ચોખા)', hi: 'धान (चावल)' },
    wheat: { en: 'Wheat', gu: 'ઘઉં', hi: 'गेहूँ' },
    maize: { en: 'Maize', gu: 'મકાઈ', hi: 'मक्का' },
    chickpea: { en: 'Chickpea', gu: 'ચણા', hi: 'चना' },
    pigeon_pea: { en: 'Pigeon Pea', gu: 'તુવેર', hi: 'अरहर (तूर)' },
    green_gram: { en: 'Green Gram', gu: 'મગ', hi: 'मूँग' },
    tomato: { en: 'Tomato', gu: 'ટામેટા', hi: 'टमाटर' },
    potato: { en: 'Potato', gu: 'બટાકા', hi: 'आलू' },
    bell_pepper: { en: 'Bell Pepper', gu: 'શિમલા મરચા', hi: 'शिमला मिर्च' },
    brinjal: { en: 'Brinjal', gu: 'રીંગણ', hi: 'बैंगन' },
    chilli: { en: 'Chilli', gu: 'મરચા', hi: 'मिर्च' },
    okra: { en: 'Okra', gu: 'ભીંડા', hi: 'भिंडी' },
    onion: { en: 'Onion', gu: 'ડુંગળી', hi: 'प्याज' },
    cabbage: { en: 'Cabbage', gu: 'કોબીજ', hi: 'पत्तागोभी' },
    cauliflower: { en: 'Cauliflower', gu: 'ફ્લાવર', hi: 'फूलगोभी' },
    mango: { en: 'Mango', gu: 'કેરી (આંબો)', hi: 'आम' },
    banana: { en: 'Banana', gu: 'કેળા', hi: 'केला' },
    grapes: { en: 'Grapes', gu: 'દ્રાક્ષ', hi: 'अंगूर' },
    citrus: { en: 'Citrus', gu: 'લીંબુ વર્ગના ફળ', hi: 'नींबू वर्गीय फल' },
    pomegranate: { en: 'Pomegranate', gu: 'દાડમ', hi: 'अनार' },
    cotton: { en: 'Cotton', gu: 'કપાસ', hi: 'कपास' },
    sugarcane: { en: 'Sugarcane', gu: 'શેરડી', hi: 'गन्ना' },
    groundnut: { en: 'Groundnut', gu: 'મગફળી', hi: 'मूँगफली' },
    soybean: { en: 'Soybean', gu: 'સોયાબીન', hi: 'सोयाबीन' },
  };
  return map[cropId]?.[lang] ?? cropId;
}

export function getDiseaseLocalizedName(
  diseaseName: string,
  lang: LanguageCode,
  localizedNames?: { gu: string; hi: string }
): string {
  if (lang === 'en') return diseaseName;
  if (localizedNames?.[lang]) return localizedNames[lang];
  const map: Record<string, Record<'gu' | 'hi', string>> = {
    Healthy: { gu: 'તંદુરસ્ત (Healthy)', hi: 'स्वस्थ (Healthy)' },
    'Early Blight': { gu: 'આગોતરો સુકારો (Early Blight)', hi: 'अगेती झुलसा (Early Blight)' },
    'Late Blight': { gu: 'પાછોતરો સુકારો (Late Blight)', hi: 'पछेती झुलसा (Late Blight)' },
    'Bacterial Spot': { gu: 'જીવાણુજન્ય ડાઘા (Bacterial Spot)', hi: 'जीवाणु धब्बा (Bacterial Spot)' },
    'Leaf Mold': { gu: 'પાંદડાની ફૂગ (Leaf Mold)', hi: 'पत्ती फफूंदी (Leaf Mold)' },
  };
  return map[diseaseName]?.[lang] ?? diseaseName;
}


