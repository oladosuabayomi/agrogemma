// Small on-device knowledge base. In production this is the metadata that
// ships alongside the quantized Gemma weights so diagnosis works with zero
// network calls. Swap or extend this list without touching any UI code.

export const DISEASES = [
  {
    id: 'cassava-mosaic',
    crop: 'Cassava',
    name: 'Cassava Mosaic Disease',
    severity: 'moderate',
    confidence: 91,
    signs: [
      { icon: 'grid', label: 'Yellow mosaic pattern' },
      { icon: 'waves', label: 'Leaf distortion' },
      { icon: 'droplet', label: 'Vein discoloration' },
    ],
    actions: [
      'Remove infected stems',
      'Burn infected plants immediately',
      'Plant resistant varieties next season',
    ],
    summary:
      'A viral disease spread by whiteflies that stunts growth and cuts tuber yield if left unmanaged.',
  },
  {
    id: 'tomato-early-blight',
    crop: 'Tomato',
    name: 'Early Blight',
    severity: 'low',
    confidence: 87,
    signs: [
      { icon: 'target', label: 'Concentric brown rings' },
      { icon: 'leaf', label: 'Lower leaf yellowing' },
      { icon: 'waves', label: 'Leaf curling at edges' },
    ],
    actions: [
      'Prune and destroy affected lower leaves',
      'Apply copper-based fungicide',
      'Rotate crops next planting season',
    ],
    summary:
      'A fungal disease that starts on older leaves and can spread to stems and fruit in humid weather.',
  },
  {
    id: 'maize-healthy',
    crop: 'Maize',
    name: 'Healthy',
    severity: 'normal',
    confidence: 96,
    signs: [
      { icon: 'check', label: 'Uniform green colour' },
      { icon: 'leaf', label: 'No lesions detected' },
      { icon: 'droplet', label: 'Normal moisture levels' },
    ],
    actions: [
      'Continue current watering schedule',
      'Scout again in 7 days',
      'No treatment required',
    ],
    summary: 'No signs of pest damage or disease. Keep up the current care routine.',
  },
  {
    id: 'pepper-bacterial-spot',
    crop: 'Pepper',
    name: 'Bacterial Spot',
    severity: 'high',
    confidence: 89,
    signs: [
      { icon: 'target', label: 'Water-soaked lesions' },
      { icon: 'waves', label: 'Leaf drop starting' },
      { icon: 'droplet', label: 'Fruit scabbing' },
    ],
    actions: [
      'Remove and destroy infected plants',
      'Avoid overhead irrigation',
      'Apply copper-based bactericide early morning',
    ],
    summary:
      'A fast-spreading bacterial infection favoured by warm, wet conditions. Early removal limits spread.',
  },
];

export const SEVERITY_STYLES = {
  normal: {
    label: 'Normal',
    badge: 'bg-leaf-200 text-forest-800',
    dot: 'bg-forest-600',
  },
  low: {
    label: 'Low',
    badge: 'bg-mint-100 text-forest-700',
    dot: 'bg-forest-500',
  },
  moderate: {
    label: 'Moderate Severity',
    badge: 'bg-clay-100 text-clay-500',
    dot: 'bg-clay-500',
  },
  high: {
    label: 'High Severity',
    badge: 'bg-rose-100 text-rose-600',
    dot: 'bg-rose-500',
  },
};

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'pcm', label: 'Pidgin' },
  { code: 'yo', label: 'Yoruba' },
];
