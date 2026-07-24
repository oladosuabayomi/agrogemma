import { DISEASES } from '@/data/diseaseKnowledge';

/**
 * This module is the seam between the UI and the actual on-device model.
 *
 * Today it simulates a local Gemma pass (staged progress + a knowledge-base
 * lookup) so the whole app is fully clickable end to end without a model
 * file. When the real quantized Gemma build lands, only `runLocalDiagnosis`
 * needs to change — swap the body for a call into the on-device runtime
 * (e.g. MediaPipe LLM Inference / llama.cpp WASM / a native bridge) and keep
 * the same signature: (imageBlob, { onStage }) => Promise<DiagnosisResult>.
 */

export const ANALYSIS_STAGES = [
  { key: 'load', label: 'Loading Gemma model weights…', weight: 0.2 },
  { key: 'preprocess', label: 'Preprocessing leaf image…', weight: 0.2 },
  { key: 'infer', label: 'Running on-device inference…', weight: 0.45 },
  { key: 'postprocess', label: 'Matching against crop knowledge base…', weight: 0.15 },
];

function seededPick(seed, list) {
  const hash = Array.from(seed).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return list[hash % list.length];
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Runs a (simulated) local diagnosis pass over an image.
 * @param {Blob|File|string} image - captured/selected image or a seed string
 * @param {{ onStage?: (stage: {key:string,label:string,progress:number}) => void, crop?: string }} opts
 */
export async function runLocalDiagnosis(image, opts = {}) {
  const { onStage } = opts;
  let cumulative = 0;

  for (const stage of ANALYSIS_STAGES) {
    onStage?.({ ...stage, progress: cumulative });
    // Stagger timing so the UI reads as real inference work, not a spinner.
    await wait(420 + Math.random() * 380);
    cumulative += stage.weight;
    onStage?.({ ...stage, progress: Math.min(cumulative, 1) });
  }

  const seed =
    typeof image === 'string' ? image : `${image?.name || 'scan'}-${image?.size || Date.now()}`;
  const result = seededPick(seed, DISEASES);

  return {
    ...result,
    scanId: `CG-${Math.floor(10000 + Math.random() * 89999)}`,
    timestamp: new Date().toISOString(),
    confidence: Math.min(99, result.confidence + Math.round(Math.random() * 4 - 2)),
  };
}

export function getGpsPlaceholder() {
  // Placeholder telemetry the real capture pipeline will fill in from the
  // device GPS. Kept here so the UI has a stable shape to render.
  return { lat: 7.4671, lng: 3.9411, tempC: 29.1 };
}
