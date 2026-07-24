'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Info,
  Grid2x2,
  Waves,
  Droplet,
  Target,
  Leaf,
  Check,
  ClipboardCheck,
  Play,
  Pause,
  Globe,
  Camera,
  Save,
  Sparkles,
} from 'lucide-react';
import SeverityBadge from '@/components/app/SeverityBadge';
import { LANGUAGES } from '@/data/diseaseKnowledge';
import { useAppContext } from '@/lib/context/AppContext';
import { useT } from '@/lib/i18n/useT';

const ICONS = { grid: Grid2x2, waves: Waves, droplet: Droplet, target: Target, leaf: Leaf, check: Check };

export default function ResultsPage() {
  const router = useRouter();
  const { language, setLanguage } = useAppContext();
  const t = useT();
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState({});
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const [voices, setVoices] = useState([]);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem('agrogemma_last_result');
    if (raw) {
      setResult(JSON.parse(raw));
    } else {
      router.replace('/dashboard');
    }
  }, [router]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    setSpeechSupported(true);

    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const getSpeechLang = (code) => {
    if (code === 'yo') return 'yo-NG';
    if (code === 'pcm') return 'en-US';
    return 'en-US';
  };

  const selectVoice = (voicesList, lang) => {
    if (!voicesList.length) return null;
    const preferred = voicesList.find(
      (voice) => voice.lang.toLowerCase().startsWith(lang.toLowerCase())
    );
    if (preferred) return preferred;
    const countryMatch = voicesList.find((voice) =>
      voice.name.toLowerCase().includes('niger') || voice.name.toLowerCase().includes('afric')
    );
    return countryMatch || voicesList[0];
  };

  const makeSpeechText = (langCode) => {
    if (!result) return '';
    const confidenceText = `${result.confidence}% confidence`;
    if (langCode === 'pcm') {
      return `Dis diagnosis na for ${result.crop}. E be ${result.diseaseName} with ${confidenceText}. E mean say this leaf get problem. The best thing to do now na: ${result.actions.join(', ')}.`;
    }
    if (langCode === 'yo') {
      return `Ayẹwo yi jẹ fun ${result.crop}. Ọràn naa ni ${result.diseaseName} pẹlú ${confidenceText}. Ẹ̀yà ewé yii nilo ìtọju. Ṣe eyi: ${result.actions.join(', ')}.`;
    }
    return `This diagnosis is for ${result.crop}. It is ${result.diseaseName} with ${confidenceText}. The leaf shows signs of trouble. Recommended actions are: ${result.actions.join(', ')}.`;
  };

  const handleSpeechToggle = () => {
    if (!speechSupported || !result) return;

    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }

    const speechText = makeSpeechText(language);
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = getSpeechLang(language);
    utterance.voice = selectVoice(voices, utterance.lang);
    utterance.rate = language === 'yo' ? 0.96 : 1.02;
    utterance.pitch = 1;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    const cancelSpeech = () => {
      window.speechSynthesis.cancel();
      setPlaying(false);
    };
    return cancelSpeech;
  }, [playing]);

  if (!result) return null;

  const langLabel = LANGUAGES.find((l) => l.code === language)?.label || 'English';

  return (
    <div className="py-6">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <div className="relative overflow-hidden rounded-3xl shadow-card-lg">
            <div className="relative aspect-[4/3] w-full bg-forest-900">
              {result.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={result.imageUrl} alt={`${result.crop} leaf`} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-leaf-300/30">
                  <Leaf size={72} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-800">
                {t.results.analysisComplete}
              </span>
            </div>

            <div className="bg-white p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">{t.results.cropLabel}</p>
                  <p className="font-display text-xl font-bold text-forest-950">{result.crop}</p>
                </div>
                <SeverityBadge severity={result.severity} className="mt-1" />
              </div>
              <div className="my-4 h-px bg-forest-900/8" />
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">{t.results.diseaseLabel}</p>
                  <p className="font-display text-lg font-bold text-forest-950">{result.diseaseName}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">{t.results.confidenceLabel}</p>
                  <p className="font-display text-2xl font-extrabold text-forest-600">
                    {result.confidence}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {result.summary && (
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{result.summary}</p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-forest-800/5 p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-forest-800">
              <Info size={16} /> {t.results.whyDiagnosis}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {(result.signs || []).map((sign) => {
                const Icon = ICONS[sign.icon] || Leaf;
                return (
                  <div key={sign.label} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-800/8 text-forest-700">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm font-medium text-ink-700">{sign.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-leaf-200/30 p-5">
            <p className="flex items-center justify-between text-sm font-bold text-forest-900">
              {t.results.recommendedActions}
              <ClipboardCheck size={17} className="text-forest-700" />
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {(result.actions || []).map((action, i) => (
                <label
                  key={action}
                  className="flex cursor-pointer items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card"
                >
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
                    className="h-4 w-4 rounded border-ink-300 text-forest-700 focus:ring-forest-500"
                  />
                  <span
                    className={`text-sm font-medium ${checked[i] ? 'text-ink-300 line-through' : 'text-ink-700'
                      }`}
                  >
                    {action}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-forest-700 to-forest-900 p-6 text-center text-mint-50">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-100/60">
              {t.results.audioAssistance}
            </p>
            <p className="mt-1 font-display text-lg font-bold">{t.results.listenDiagnosis}</p>
            <button
              onClick={handleSpeechToggle}
              className="relative mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-forest-800 shadow-card-lg transition-transform active:scale-90"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing && (
                <span className="absolute inset-0 rounded-full border-2 border-white animate-pulse-ring" />
              )}
              {playing ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
            </button>
            <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5">
              <Globe size={13} />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-mint-50 outline-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="text-forest-900">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            {!speechSupported && (
              <p className="mt-3 text-[11px] text-rose-100/80">
                {t.results.speechUnavailable}
              </p>
            )}
            {playing && speechSupported && (
              <p className="mt-3 text-[11px] text-mint-100/60">
                {t.results.speakingIn} {langLabel}…
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/scan"
              className="flex items-center justify-center gap-2 rounded-full border border-forest-700 px-5 py-3 text-sm font-semibold text-forest-800"
            >
              <Camera size={16} /> {t.results.scanAnother}
            </Link>
            <button
              onClick={() => setSaved(true)}
              className="flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-mint-50 shadow-card"
            >
              {saved ? <Sparkles size={16} /> : <Save size={16} />}
              {saved ? t.common.saved : t.common.save}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
