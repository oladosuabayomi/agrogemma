/**
 * AgroGemma – UI Translations
 * Covers: English (en), Nigerian Pidgin (pcm), Yoruba (yo)
 *
 * Keys are organised by page / component so they are easy to locate.
 * All three locales MUST have the same keys; missing keys fall back to 'en'.
 */

const translations = {
  /* ─── COMMON ─────────────────────────────────────── */
  common: {
    en: {
      appName: 'AgroGemma',
      loading: 'Loading…',
      back: 'Back',
      save: 'Save Result',
      saved: 'Saved!',
      viewAll: 'View all',
      viewReport: 'View Report',
      retryCam: 'Retry camera',
      offlineReady: 'Offline Ready',
      readyOffline: 'Ready to go offline',
      gemmaLocal: 'Gemma AI Local',
    },
    pcm: {
      appName: 'AgroGemma',
      loading: 'E dey load…',
      back: 'Go back',
      save: 'Save Result',
      saved: 'E don save!',
      viewAll: 'See all',
      viewReport: 'See Report',
      retryCam: 'Try camera again',
      offlineReady: 'Offline Ready',
      readyOffline: 'E go work without internet',
      gemmaLocal: 'Gemma AI Local',
    },
    yo: {
      appName: 'AgroGemma',
      loading: 'Ẹ dúró díẹ̀…',
      back: 'Padà sẹ́hìn',
      save: 'Fi Àbájáde Pamọ́',
      saved: 'Àti fipamọ́!',
      viewAll: 'Wo gbogbo rẹ',
      viewReport: 'Wo Ìjábọ̀',
      retryCam: 'Gbìyànjú kámẹ́rà mọ̀',
      offlineReady: 'Ó ṣetán Láìsí Íntánẹ́ẹ̀tì',
      readyOffline: 'Ó ṣetán fún ìlò láìsí Íntánẹ́ẹ̀tì',
      gemmaLocal: 'Gemma AI Àdúgbò',
    },
  },

  /* ─── BOTTOM NAV ──────────────────────────────────── */
  nav: {
    en: {
      home: 'Home',
      scan: 'Scan',
      history: 'History',
    },
    pcm: {
      home: 'Home',
      scan: 'Scan',
      history: 'History',
    },
    yo: {
      home: 'Ilé',
      scan: 'Ṣàyẹ̀wò',
      history: 'Ìtàn',
    },
  },

  /* ─── DASHBOARD ───────────────────────────────────── */
  dashboard: {
    en: {
      greeting: 'Good Morning',
      subtitle: 'What would you like to diagnose today?',
      scanCard: 'Scan Crop Leaf',
      scanCardSub: 'Instant AI disease diagnosis via camera',
      galleryCard: 'Choose From Gallery',
      galleryCardSub: 'Analyze existing photos from storage',
      proTip: 'Pro Tip',
      proTipDesc: 'Ensure good natural lighting for the most accurate leaf scan results.',
      weatherLabel: 'Optimal for scanning',
      humidityLabel: 'Humidity',
      soilLabel: 'Soil dampness: Good',
      recentScans: 'Recent scans',
    },
    pcm: {
      greeting: 'Good Morning',
      subtitle: 'Wetin you wan diagnose today?',
      scanCard: 'Scan Crop Leaf',
      scanCardSub: 'AI go diagnose your plant sickness sharp sharp',
      galleryCard: 'Pick From Gallery',
      galleryCardSub: 'Analyze photos wey dey inside your phone',
      proTip: 'Pro Tip',
      proTipDesc: 'Make sure the light dey correct before you scan the leaf.',
      weatherLabel: 'E good for scanning',
      humidityLabel: 'Humidity',
      soilLabel: 'Soil wet: Good',
      recentScans: 'Recent scans',
    },
    yo: {
      greeting: 'Ẹ káàárọ̀',
      subtitle: 'Kíni o fẹ́ ṣàyẹ̀wò lónìí?',
      scanCard: 'Ṣàyẹ̀wò Ewé Àgbàdo',
      scanCardSub: 'Àyẹ̀wò àìsàn ọ̀gbìn lẹsẹkẹsẹ pẹ̀lú AI',
      galleryCard: 'Yan Fọ́tò Látinú Àpamọ́',
      galleryCardSub: 'Ṣàyẹ̀wò àwọn fọ́tò tó wà ní fóònù rẹ',
      proTip: 'Ìmọ̀ràn Pàtàkì',
      proTipDesc: 'Rí i dájú pé ìmọ́lẹ̀ dára kó bá ṣe ìwọ̀n ewé dára.',
      weatherLabel: 'Ó dára fún àyẹ̀wò',
      humidityLabel: 'Ìpele Omi',
      soilLabel: 'Ilẹ̀ tutù: Dára',
      recentScans: 'Àwọn àyẹ̀wò ìgbàìṣẹ̀yìn',
    },
  },

  /* ─── SCAN PAGE ───────────────────────────────────── */
  scan: {
    en: {
      title: 'Identify Crop',
      tipsTitle: 'Tips for better results',
      tip1: 'Hold the leaf flat',
      tip2: 'Use natural lighting',
      tip3: 'Fill most of frame',
      tip4: 'Avoid blurry photos',
      controls: 'Scan controls',
      hint1: 'Use a steady hand',
      hint2: 'Keep the leaf centered',
      hint3: 'Prefer even natural light',
      startingCamera: 'Starting camera…',
      requestingPerm: 'Requesting camera permission…',
      tryingDefault: 'Trying default camera…',
      camUnavailable: "Camera access isn't available — use gallery or capture to continue with a sample scan.",
      camPoint: 'Point the crop into the frame and tap Capture.',
      camReady: 'Camera ready.',
      retrying: 'Retrying camera…',
      retryFailed: 'Retry failed. Use gallery or enable camera permission in your browser.',
      camBrowser: 'Camera is unavailable in this browser.',
      camStart: 'Starting camera…',
    },
    pcm: {
      title: 'Identify Your Plant',
      tipsTitle: 'Tips to get better result',
      tip1: 'Hold the leaf flat',
      tip2: 'Use natural light',
      tip3: 'Fill the frame well',
      tip4: 'Avoid blurry photo',
      controls: 'Scan controls',
      hint1: 'Hold your hand steady',
      hint2: 'Keep leaf for center',
      hint3: 'Use good natural light',
      startingCamera: 'Camera dey start…',
      requestingPerm: 'Asking for camera permission…',
      tryingDefault: 'Trying default camera…',
      camUnavailable: 'Camera no dey available — use gallery or capture to continue.',
      camPoint: 'Put the crop inside the frame, then press Capture.',
      camReady: 'Camera don ready.',
      retrying: 'Trying camera again…',
      retryFailed: 'E no work. Use gallery or allow camera permission for your browser.',
      camBrowser: 'Camera no dey work for this browser.',
      camStart: 'Camera dey start…',
    },
    yo: {
      title: 'Ṣe Ìdánimọ̀ Ọ̀gbìn',
      tipsTitle: 'Àwọn ìmọ̀ràn fún àbájáde tó dára',
      tip1: 'Dì ewé ní pátápátá',
      tip2: 'Lo ìmọ́lẹ̀ àdáyébá',
      tip3: 'Kún fèrèsé náà kún',
      tip4: 'Yẹra fún fọ́tò dídìgbọ̀n',
      controls: 'Àwọn ìdarí àyẹ̀wò',
      hint1: 'Lo ọwọ́ tó dúró ṣinṣin',
      hint2: 'Pa ewé mọ́ àárín',
      hint3: 'Fẹ́ ìmọ́lẹ̀ àdáyébá dọ́gba',
      startingCamera: 'Kámẹ́rà ń bẹ̀rẹ̀…',
      requestingPerm: 'Ń béèrè fún àṣẹ kámẹ́rà…',
      tryingDefault: 'Ń gbìyànjú kámẹ́rà àkọ́kọ́…',
      camUnavailable: 'Kámẹ́rà kò wà — lo ìkójọpọ̀ tàbí yàwòrán láti tẹ̀síwájú.',
      camPoint: 'Fi ọ̀gbìn sínú àpótí, kí o tẹ Yàwòrán.',
      camReady: 'Kámẹ́rà ti ṣetán.',
      retrying: 'Ń gbìyànjú kámẹ́rà mọ̀…',
      retryFailed: 'Kò ṣiṣẹ́. Lo ìkójọpọ̀ tàbí fúnni ní àṣẹ kámẹ́rà.',
      camBrowser: 'Kámẹ́rà kò ṣiṣẹ́ nínú aṣàwákiri yìí.',
      camStart: 'Kámẹ́rà ń bẹ̀rẹ̀…',
    },
  },

  /* ─── HISTORY PAGE ────────────────────────────────── */
  history: {
    en: {
      title: 'Diagnosis History',
      subtitle: 'Review and monitor your crop health scans.',
      searchPlaceholder: 'Search diagnoses…',
      noResults: 'No diagnoses match',
    },
    pcm: {
      title: 'Diagnosis History',
      subtitle: 'See and monitor all your crop health scans.',
      searchPlaceholder: 'Search diagnoses…',
      noResults: 'No diagnosis match',
    },
    yo: {
      title: 'Ìtàn Àyẹ̀wò',
      subtitle: 'Ṣàgbéyẹ̀wò àti ṣàmójútó àwọn àyẹ̀wò ìlera ọ̀gbìn rẹ.',
      searchPlaceholder: 'Wá àwọn àyẹ̀wò…',
      noResults: 'Kò sí àyẹ̀wò tó bá',
    },
  },

  /* ─── RESULTS PAGE ────────────────────────────────── */
  results: {
    en: {
      analysisComplete: 'Analysis Complete',
      cropLabel: 'Crop',
      diseaseLabel: 'Disease',
      confidenceLabel: 'Confidence',
      whyDiagnosis: 'Why this diagnosis?',
      recommendedActions: 'Recommended Actions',
      audioAssistance: 'Audio Assistance',
      listenDiagnosis: 'Listen to Diagnosis',
      speakingIn: 'Speaking in',
      speechUnavailable: 'Speech playback is unavailable in this browser.',
      scanAnother: 'Scan Another',
    },
    pcm: {
      analysisComplete: 'Analysis Don Finish',
      cropLabel: 'Crop',
      diseaseLabel: 'Sickness',
      confidenceLabel: 'Confidence',
      whyDiagnosis: 'Why e come out like this?',
      recommendedActions: 'Wetin You Go Do',
      audioAssistance: 'Audio Help',
      listenDiagnosis: 'Listen to Diagnosis',
      speakingIn: 'E dey speak',
      speechUnavailable: 'Voice play no dey work for this browser.',
      scanAnother: 'Scan Another',
    },
    yo: {
      analysisComplete: 'Àyẹ̀wò Ti Parí',
      cropLabel: 'Ọ̀gbìn',
      diseaseLabel: 'Àrùn',
      confidenceLabel: 'Ìgbẹ́kẹ̀lé',
      whyDiagnosis: 'Kíni ìdí fún àyẹ̀wò yìí?',
      recommendedActions: 'Àwọn Ìgbéṣẹ̀ Tí A Gbà Níyànjú',
      audioAssistance: 'Ìrànlọ́wọ́ Ohùn',
      listenDiagnosis: 'Gbọ Àyẹ̀wò',
      speakingIn: 'Ó ń sọ ní',
      speechUnavailable: 'Ìtúpalẹ̀ ohùn kò ṣiṣẹ́ nínú aṣàwákiri yìí.',
      scanAnother: 'Ṣàyẹ̀wò Mìíràn',
    },
  },
};

/**
 * Returns the translations object for a given language code.
 * Falls back to English for any missing key.
 *
 * @param {string} langCode – 'en' | 'pcm' | 'yo'
 * @returns {{ [section: string]: { [key: string]: string } }}
 */
export function getTranslations(langCode) {
  const code = ['en', 'pcm', 'yo'].includes(langCode) ? langCode : 'en';

  const result = {};
  for (const section of Object.keys(translations)) {
    result[section] = {
      ...translations[section]['en'],   // base – English fallback
      ...(translations[section][code] || {}),
    };
  }
  return result;
}

export default translations;
