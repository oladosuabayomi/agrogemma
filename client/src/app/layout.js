import './globals.css';
import { AppProvider } from '@/lib/context/AppContext';

// AgroGemma is an offline-first app, so its type stack intentionally avoids
// a Google Fonts network fetch at build/runtime — everything below resolves
// to fonts already on the device. Personality comes from weight, tracking,
// and scale rather than a bespoke webfont. Swap in next/font/google here if
// the deploy target always has connectivity for the initial page load.

export const metadata = {
  title: 'AgroGemma — Offline Crop Disease Assistant',
  description:
    'AgroGemma diagnoses crop diseases from a leaf photo using Gemma AI running entirely on-device — no signal required, spoken back in the farmer\'s own language.',
  keywords: ['AgroGemma', 'Gemma', 'crop disease', 'offline AI', 'agriculture', 'farmers'],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#123524',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
