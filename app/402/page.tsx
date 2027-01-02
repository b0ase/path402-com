import Link from 'next/link';
import { ResearchArchive, Struck } from '@/components/ResearchArchive';

const LATER = [
  "One line on this page was struck through on 8 December 2026. It's now also marked so that screen readers and text searches can tell. Please don't rely on it.",
];

// This page was the whitepaper paywall: a big $402 button that bought platform tokens for $0.01 via /api/token/buy and
// then opened the PDF. The purchase is retired (8 Dec 2026); the button is kept below as struck text, not a control.
export default function WhitepaperPaywallPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white font-mono pt-14">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <ResearchArchive extra={LATER} />

        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">$402 whitepaper paywall</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This page was a paywall. Its button read: <Struck n={4}>$402 &mdash; $0.01 &rarr; [platform tokens], then download the PDF</Struck>
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">
          The purchase is retired. The whitepaper is kept as part of the research archive.
        </p>
        <Link
          href="/whitepaper"
          className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest text-xs hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
        >
          Read the whitepaper
        </Link>
      </div>
    </div>
  );
}
