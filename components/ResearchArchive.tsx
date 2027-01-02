/**
 * Research archive notice (PATH402 retired 8 December 2026).
 *
 * Every archived page shows the same numbered amendments, so a marker like [A2] means the same thing on every page.
 * Wrong lines stay on the page, struck through with <del>, followed by <A n={...} />. Nothing is silently deleted.
 *
 * Wording rules (legal, 8 Dec 2026): each amendment reads "Amendment N, 8 Dec 2026: ...", says only what is true
 * ("retired", "not offered", "carries no rights"), and says nothing about $402's value, price, scarcity or prospects.
 */

import type { ReactNode } from 'react';
import { AMENDED_ON } from '@/lib/amended-on';

export const AMENDMENTS = [
  'PATH402 is retired. This page is kept as a record of the research. Nothing on it is offered or sold.',
  'Staking, dividends, revenue sharing and serving rewards are retired. No shares, equity, ownership, returns or investment of any kind are offered. Lines that said otherwise are struck through and marked [A2].',
  'Path tokens and domain tokens are retired. Lines that offered them are struck through and marked [A3].',
  '$402 is a mined PoW20 BSV-21 token. It carries no rights. Lines that promoted it, including anything about its price, value, scarcity, distribution or prospects, are struck through and marked [A4].',
] as const;

const amendedDay = () => new Date(`${AMENDED_ON}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/**
 * `light` keeps the box light in dark mode, for pages that are always white (e.g. the academic paper).
 * `extra`: this page's own later amendments, from number 5, dated lib/amended-on.ts.
 */
export function ResearchArchive({ className = '', light = false, extra = [] }: { className?: string; light?: boolean; extra?: readonly string[] }) {
  const box = light ? 'border-zinc-900 bg-zinc-50' : 'border-zinc-900 dark:border-zinc-200 bg-zinc-50 dark:bg-zinc-950';
  const lead = light ? 'text-zinc-900' : 'text-zinc-900 dark:text-zinc-100';
  const list = light ? 'text-zinc-700' : 'text-zinc-700 dark:text-zinc-300';
  const day = amendedDay();
  return (
    <aside
      aria-label="Research archive"
      className={`not-prose border-2 ${box} p-5 md:p-6 my-6 font-mono text-left ${className}`}
    >
      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2">Research archive</div>
      <p className={`text-sm ${lead} mb-3`}>
        Retired 8 December 2026. Kept as a record of the research. Nothing here is offered. Amendments:
      </p>
      <ol className={`list-decimal pl-5 space-y-2 text-xs ${list}`}>
        {AMENDMENTS.map((text, i) => (
          <li key={i} id={`amendment-${i + 1}`}>
            Amendment {i + 1}, 8 Dec 2026: {text}
          </li>
        ))}
        {extra.map((text, i) => (
          <li key={`extra-${i}`} id={`amendment-${AMENDMENTS.length + i + 1}`}>
            Amendment {AMENDMENTS.length + i + 1}, {day}: {text}
          </li>
        ))}
      </ol>
    </aside>
  );
}

/** Superscript marker after a struck line, linking to its amendment: <del>...</del><A n={2} /> */
export function A({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 text-[0.65em] font-bold no-underline">
      <a href={`#amendment-${n}`} className="text-red-600 dark:text-red-400 hover:underline">
        [A{n}]
      </a>
    </sup>
  );
}

/**
 * A struck line and its markers. `block`: a whole passage. ⚠ Always with this, never with a line-through class alone: a screen reader, a search engine or an AI
 * can't see a class, and would read the line as if it still held.
 */
export function Struck({ n, block = false, children }: { n: number | readonly number[]; block?: boolean; children: ReactNode }) {
  return (
    <>
      <span className="sr-only">Struck out: </span>
      <del className={block ? 'block opacity-60' : undefined}>{children}</del>
      {[n].flat().map((x) => <A key={x} n={x} />)}
    </>
  );
}

/** One dated amendment in its own box, for a page with nothing struck (the home page). */
export function Amendment({ n, children }: { n: number; children: ReactNode }) {
  return (
    <aside aria-label="Amendments" className="border-2 border-zinc-900 dark:border-zinc-200 bg-zinc-50 dark:bg-zinc-950 p-5 mb-12 text-sm text-zinc-700 dark:text-zinc-300">
      <strong>Amendment {n}, {amendedDay()}:</strong> {children}
    </aside>
  );
}
