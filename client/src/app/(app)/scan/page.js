'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Camera as CameraIcon,
  Image as ImageIcon,
  Zap,
  ZapOff,
  Info,
  UtensilsCrossed,
  Sun,
  Scan,
  ImageOff,
} from 'lucide-react';
import Link from 'next/link';
import { useT } from '@/lib/i18n/useT';

export default function ScanPage() {
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);
  const router = useRouter();
  const t = useT();

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [cameraMessage, setCameraMessage] = useState('');
  const [flash, setFlash] = useState(false);
  const [flashPulse, setFlashPulse] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const stopStream = () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };

    async function tryCamera(constraints) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return null;
        }
        return stream;
      } catch (err) {
        return null;
      }
    }

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(true);
        setCameraMessage('camBrowser');
        return;
      }

      setCameraReady(false);
      setCameraError(false);
      setCameraMessage('requestingPerm');

      let stream = await tryCamera({ video: { facingMode: 'environment' }, audio: false });
      if (!stream) {
        setCameraMessage('tryingDefault');
        stream = await tryCamera({ video: true, audio: false });
      }

      if (!stream) {
        setCameraError(true);
        setCameraMessage('camUnavailable');
        return;
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraReady(true);
      setCameraMessage('camPoint');
    }

    startCamera();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, []);

  // Resolve camera message key → translated string
  const resolvedCameraMessage = t.scan[cameraMessage] || cameraMessage;

  function goToAnalysis(imageUrl, name) {
    sessionStorage.setItem('agrogemma_pending_image', imageUrl);
    sessionStorage.setItem('agrogemma_pending_name', name);
    router.push('/analyzing');
  }

  function handleCapture() {
    setFlashPulse(true);
    setTimeout(() => setFlashPulse(false), 180);

    if (cameraReady && videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 720;
      canvas.height = video.videoHeight || 720;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        goToAnalysis(url, `capture-${Date.now()}.jpg`);
      }, 'image/jpeg', 0.9);
    } else {
      goToAnalysis('camera-capture-fallback', `capture-${Date.now()}.jpg`);
    }
  }

  function handleFilePick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    goToAnalysis(URL.createObjectURL(file), file.name);
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black lg:static lg:z-auto lg:min-h-[calc(100vh-2rem)] lg:overflow-hidden lg:rounded-3xl">
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/dashboard" className="text-white/90">
          <ArrowLeft size={22} />
        </Link>
        <h1 className="text-base font-semibold text-white">{t.scan.title}</h1>
        <button onClick={() => setFlash((v) => !v)} className="text-white/90">
          {flash ? <Zap size={20} /> : <ZapOff size={20} />}
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {cameraReady && !cameraError ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-forest-950 to-black text-white/50">
            <ImageOff size={32} />
            <p className="max-w-[220px] text-center text-sm">
              {cameraError ? t.scan.camUnavailable : t.scan.camStart}
            </p>
          </div>
        )}

        <motion.div
          className="pointer-events-none absolute inset-0 bg-white"
          animate={{ opacity: flashPulse ? 0.85 : 0 }}
          transition={{ duration: 0.15 }}
        />

        {/* framing guide */}
        <div className="absolute inset-x-8 top-1/2 aspect-square -translate-y-1/2 rounded-2xl border-2 border-white/70">
          <span className="absolute -left-0.5 -top-0.5 h-6 w-6 rounded-tl-2xl border-l-4 border-t-4 border-leaf-400" />
          <span className="absolute -right-0.5 -top-0.5 h-6 w-6 rounded-tr-2xl border-r-4 border-t-4 border-leaf-400" />
          <span className="absolute -bottom-0.5 -left-0.5 h-6 w-6 rounded-bl-2xl border-b-4 border-l-4 border-leaf-400" />
          <span className="absolute -bottom-0.5 -right-0.5 h-6 w-6 rounded-br-2xl border-b-4 border-r-4 border-leaf-400" />
          {cameraReady && (
            <motion.div
              className="absolute inset-x-2 h-0.5 bg-leaf-400/80 shadow-glow"
              animate={{ top: ['6%', '92%', '6%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>

        <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-black/60 p-4 text-white backdrop-blur-sm">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Info size={15} className="text-leaf-400" /> {t.scan.tipsTitle}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-y-1.5 text-xs text-white/70">
            <span className="flex items-center gap-1.5">
              <UtensilsCrossed size={13} /> {t.scan.tip1}
            </span>
            <span className="flex items-center gap-1.5">
              <Sun size={13} /> {t.scan.tip2}
            </span>
            <span className="flex items-center gap-1.5">
              <Scan size={13} /> {t.scan.tip3}
            </span>
            <span className="flex items-center gap-1.5">
              <ImageOff size={13} /> {t.scan.tip4}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white/90 p-6 shadow-card-lg lg:grid lg:grid-cols-[1fr_220px] lg:items-center lg:gap-6">
        <div className="space-y-3 text-sm text-forest-900">
          <p className="font-semibold">{t.scan.controls}</p>
          <p className="text-ink-500">{resolvedCameraMessage}</p>
          <ul className="space-y-1 text-ink-600">
            <li>• {t.scan.hint1}</li>
            <li>• {t.scan.hint2}</li>
            <li>• {t.scan.hint3}</li>
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between lg:mt-0">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-forest-800/15 text-forest-800"
            aria-label="Choose from gallery"
          >
            <ImageIcon size={20} />
          </button>
          <button
            onClick={handleCapture}
            disabled={!cameraReady && !cameraError}
            className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-forest-800/20 bg-forest-700 text-mint-50 shadow-card-lg transition-transform active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Capture photo"
          >
            <CameraIcon size={24} />
          </button>
          <button
            onClick={() => {
              setCameraError(false);
              setCameraMessage('retrying');
              navigator.mediaDevices?.getUserMedia?.({ video: true, audio: false })
                .then((stream) => {
                  streamRef.current?.getTracks().forEach((track) => track.stop());
                  streamRef.current = stream;
                  if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                  }
                  setCameraReady(true);
                  setCameraMessage('camReady');
                })
                .catch(() => {
                  setCameraError(true);
                  setCameraMessage('retryFailed');
                });
            }}
            className="hidden rounded-full bg-forest-800 px-4 py-3 text-xs font-semibold text-mint-50 transition-colors hover:bg-forest-700 lg:inline-flex"
          >
            {t.common.retryCam}
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFilePick}
        />
      </div>
    </div>
  );
}
