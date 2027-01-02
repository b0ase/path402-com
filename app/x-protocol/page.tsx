import { readFileSync } from 'fs';
import { resolve } from 'path';
import { marked } from 'marked';
import type { Metadata } from 'next';
import matter from 'gray-matter';
import { AMENDMENTS, ResearchArchive, Struck } from '@/components/ResearchArchive';

export const metadata: Metadata = {
  title: 'The X Protocol: x401 / x402 / x403 (research archive) — PATH402',
  description: 'Three DNS records. Three subdomains. Identity (x401), Payment (x402), and Conditions (x403) for any website on earth. The MX record model applied to the programmable web.',
  openGraph: {
    title: '$402 — x401 / x402 / x403',
    description: 'Three DNS records. Three subdomains. Identity, payment, and conditions for any website on earth. The MX record for the programmable web.',
    url: 'https://path402.com/x-protocol',
    siteName: '$402',
  },
  twitter: {
    card: 'summary_large_image',
    title: '$402 — x401 / x402 / x403',
    description: 'Three DNS records. Identity, payment, and conditions for any website on earth.',
  },
};

const MARKED = "Some lines on this page were struck through on 8 December 2026. They're now also marked so that screen readers and text searches can tell. Please don't rely on them.";

/** The five lines this site struck on 8 December 2026. They keep the marks they had, so that Amendments 2, 3 and 4 stay true of this page. */
const FIRST_STRUCK: [string, number][] = [
  ['Revenue share on strand mints originating from your domain', 2],
  ['Tokens are tradeable — sell access you no longer need', 3],
  ['Cross-site purchasing power (tokens work on any x402-enabled site)', 3],
  ['More paywalled content → more users need x402 tokens', 4],
  ['More token demand → higher token price → more miners index', 4],
];

const mark = (n: number) => `<sup><a href="#amendment-${n}">[A${n}]</a></sup>`;

/**
 * The paper, corrected in plain sight: the strikes and the three amendments are in the file itself, which is the same as b0ase.com's and path401.com's. Here its
 * [A1] to [A3] follow this site's own four, as [A5] to [A7]. ⚠ The version on the chain is that of 12 February 2026 (its SHA-256 is below). Take the marks and our
 * one note above the drawing away and, but for one renumbered standard, this is that text.
 */
function getWhitepaper() {
  const { content, data } = matter(readFileSync(resolve(process.cwd(), 'docs/X-PROTOCOL-WHITEPAPER.md'), 'utf-8'));
  const first = AMENDMENTS.length;
  const numbered = content.replace(/ \[\[A(\d)\]\]\(#A\1\)/g, (_, n) => mark(first + Number(n)));
  const withOld = FIRST_STRUCK.reduce((text, [line, n]) => text.replace(`~~${line}~~`, `~~${line}~~${mark(n)}`), numbered);
  // "Struck out" in words too, as in components/ResearchArchive: a screen reader doesn't announce a line through text.
  const html = (marked.parse(withOld) as string).replaceAll('<del>', '<span class="sr-only">Struck out: </span><del>');
  return { html, amendments: data.amendments as string[] };
}

export default function XProtocolPage() {
  const { html, amendments } = getWhitepaper();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white">
      {/* Header bar */}
      <div className="sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-500">
              <Struck n={7}>Inscribed on BSV</Struck>
            </span>
          </div>
          <a
            href="https://whatsonchain.com/tx/7036e33a106357fcb816f8e56c56e090deb43396fc2066a16fafe865b294df67"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] font-mono text-blue-500 hover:text-blue-400 uppercase tracking-widest transition-colors"
          >
            Verify on-chain &rarr;
          </a>
        </div>
      </div>

      {/* Hero videos — X Protocol traffic lights */}
      <div className="max-w-6xl mx-auto px-3 pt-8 md:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-lg border border-zinc-800"
          >
            <source src="/x-lights.mp4" type="video/mp4" />
          </video>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-lg border border-zinc-800"
          >
            <source src="/x-junction-lights.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Whitepaper content */}
      <article className="max-w-6xl mx-auto px-3 py-8 md:py-14">
        <ResearchArchive extra={[...amendments, MARKED]} />
        <style>{`
          .wp h1 {
            font-family: var(--font-orbitron), monospace;
            font-weight: 900;
            font-size: 3rem;
            line-height: 1.1;
            letter-spacing: -0.03em;
            margin-bottom: 0.75rem;
            color: white;
          }
          @media (min-width: 768px) {
            .wp h1 { font-size: 4rem; }
          }
          .wp h2 {
            font-family: var(--font-orbitron), monospace;
            font-weight: 900;
            font-size: 1.75rem;
            letter-spacing: -0.02em;
            margin-top: 3.5rem;
            margin-bottom: 1rem;
            padding-bottom: 0.75rem;
            border-bottom: 1px solid rgba(63, 63, 70, 0.5);
            color: white;
          }
          .wp h3 {
            font-family: var(--font-orbitron), monospace;
            font-weight: 700;
            font-size: 1.3rem;
            letter-spacing: -0.01em;
            margin-top: 2.5rem;
            margin-bottom: 0.75rem;
            color: rgb(228, 228, 231);
          }
          .wp h4 {
            font-family: var(--font-jetbrains-mono), monospace;
            font-weight: 700;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-top: 2rem;
            margin-bottom: 0.5rem;
            color: rgb(59, 130, 246);
          }
          .wp p {
            font-family: var(--font-inter), sans-serif;
            font-size: 1.15rem;
            line-height: 1.85;
            color: rgb(161, 161, 170);
            margin-bottom: 1.25rem;
          }
          .wp p em {
            color: rgb(212, 212, 216);
            font-style: italic;
          }
          .wp strong {
            color: rgb(244, 244, 245);
            font-weight: 700;
          }
          .wp ul, .wp ol {
            margin-bottom: 1.25rem;
            padding-left: 1.5rem;
          }
          .wp li {
            font-family: var(--font-inter), sans-serif;
            font-size: 1.1rem;
            line-height: 1.75;
            color: rgb(161, 161, 170);
            margin-bottom: 0.4rem;
          }
          .wp li strong {
            color: rgb(244, 244, 245);
          }
          .wp a {
            color: rgb(59, 130, 246);
            text-decoration: none;
            transition: color 0.15s;
          }
          .wp a:hover {
            color: rgb(96, 165, 250);
          }
          .wp code {
            font-family: var(--font-jetbrains-mono), monospace;
            font-size: 0.95rem;
            background: rgb(24, 24, 27);
            border: 1px solid rgb(39, 39, 42);
            color: rgb(96, 165, 250);
            padding: 0.15rem 0.4rem;
            border-radius: 3px;
          }
          .wp pre {
            background: rgb(9, 9, 11);
            border: 1px solid rgb(39, 39, 42);
            border-radius: 6px;
            padding: 1.25rem;
            margin-bottom: 1.5rem;
            overflow-x: auto;
          }
          .wp pre code {
            background: none;
            border: none;
            padding: 0;
            font-size: 0.9rem;
            line-height: 1.6;
            color: rgb(161, 161, 170);
          }
          .wp blockquote {
            border-left: 3px solid rgba(59, 130, 246, 0.3);
            padding-left: 1.25rem;
            margin: 1.5rem 0;
            color: rgb(113, 113, 122);
          }
          .wp hr {
            border: none;
            border-top: 1px solid rgb(39, 39, 42);
            margin: 3rem 0;
          }
          .wp table {
            /* A wide table scrolls inside itself on a phone, not the whole page (relative: so that the hidden words stay inside it too). */
            position: relative;
            display: block;
            overflow-x: auto;
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 1.5rem;
            font-family: var(--font-jetbrains-mono), monospace;
            font-size: 0.95rem;
          }
          .wp thead {
            background: rgb(9, 9, 11);
          }
          .wp th {
            text-align: left;
            padding: 0.75rem 1rem;
            font-size: 0.8rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            color: rgb(113, 113, 122);
            border-bottom: 1px solid rgb(39, 39, 42);
          }
          .wp td {
            padding: 0.65rem 1rem;
            border-bottom: 1px solid rgb(24, 24, 27);
            color: rgb(161, 161, 170);
            vertical-align: top;
          }
          .wp del {
            opacity: 0.6;
          }
          .wp sup a {
            color: rgb(220, 38, 38);
            font-weight: 700;
          }
          .wp tbody tr:hover {
            background: rgba(59, 130, 246, 0.03);
          }
        `}</style>
        <div
          className="wp"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      {/* Footer inscription proof */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-3 py-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em]">
              The version of 12 February 2026 is on the blockchain. <Struck n={7}>Permanently inscribed on the Bitcoin blockchain</Struck>
            </span>
          </div>
          <div className="border border-zinc-800 bg-zinc-950 p-4 rounded text-left font-mono text-[10px] space-y-1.5">
            <div className="flex gap-3">
              <span className="text-zinc-600 shrink-0">TXID</span>
              <a
                href="https://whatsonchain.com/tx/7036e33a106357fcb816f8e56c56e090deb43396fc2066a16fafe865b294df67"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 break-all transition-colors"
              >
                7036e33a106357fcb816f8e56c56e090deb43396fc2066a16fafe865b294df67
              </a>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600 shrink-0">SHA-256</span>
              <span className="text-zinc-400 break-all">
                f4770d86fea19f5731e3d58ef4b19ed6d433b64cebbabbe4220e910fe64b5d14
              </span>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600 shrink-0">FORMAT</span>
              <span className="text-zinc-400">Bitcoin Schema (B + MAP + AIP)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600 shrink-0">DATE</span>
              <span className="text-zinc-400">February 12, 2026</span>
            </div>
          </div>
          <p className="text-[8px] font-mono text-zinc-600 mt-4">
            Open BSV License v4. <Struck n={7}>This document cannot be edited or deleted.</Struck>
          </p>
        </div>
      </div>
    </div>
  );
}
