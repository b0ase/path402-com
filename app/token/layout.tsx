import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '$402 Token (research archive) — PATH402',
  description: 'Research archive. PATH402 was retired on 8 December 2026. $402 is a mined PoW20 BSV-21 token. It carries no rights.',
  openGraph: {
    title: '$402 — research archive',
    description: 'Research archive. PATH402 was retired on 8 December 2026. $402 is a mined PoW20 BSV-21 token. It carries no rights.',
    url: 'https://path402.com/token',
    siteName: 'PATH402',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '$402 — research archive',
    description: 'Research archive. $402 is a mined PoW20 BSV-21 token. It carries no rights.',
  },
};

export default function TokenLayout({ children }: { children: React.ReactNode }) {
  return children;
}
