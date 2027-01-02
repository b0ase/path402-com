import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createHash } from 'node:crypto';
import matter from 'gray-matter';
import { AMENDED_ON } from '@/lib/amended-on';

const words = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** What's left once every struck passage is taken out, whatever is nested in it. */
function standing(html: string) {
  let depth = 0, out = '';
  for (const part of html.split(/(<del[^>]*>|<\/del>)/)) { if (part.startsWith('<del')) depth++; else if (part === '</del>') depth--; else if (depth === 0) out += part; }
  return words(out);
}

// `today`: lines struck for the first time by this change, and the words of the amendment that owns up to it.
const PAGES: { path: string; load: () => Promise<{ default: () => unknown }>; today?: string[]; says?: string }[] = [
  { path: '/docs/spec', load: () => import('@/app/docs/spec/page'), today: ['Creators keep 95%. Indexers earn 5% fee', 'Base Price', '+30% Trust', '+100% Viral Hit'], says: "Lines about indexers earning a fee, and about a ticket's price rising as it gets popular, have been struck through with this amendment." },
  { path: '/whitepaper', load: () => import('@/app/whitepaper/page'), today: ['The $402 protocol token is earned through Proof-of-Work mining', 'This would subsidize the network through PoW mining.', '4. EARNS → Receives $402 rewards', '1. To earn $402 rewards, nodes must mine'], says: 'Lines about earning $402 and about a token that would pay for the network' },
  { path: '/whitepaper/academic', load: () => import('@/app/whitepaper/academic/page'), today: ['$402 tokens are not bearer shares', 'anyone can hold and trade them.', "This isn't just to reward work"], says: 'Lines about bearer shares, trading and transferring tokens, and rewards for work' },
  { path: '/protocol', load: () => import('@/app/protocol/page') },
  { path: '/exec-summary', load: () => import('@/app/exec-summary/page') },
  { path: '/token', load: () => import('@/app/token/page'), today: ['they remain valid.', 'Nodes that index and serve content earn $402 mining rewards.', 'Earn $402 Tokens', 'Tokens are now minted through', '100% mined, 0% pre-mine'], says: "The sale mentioned here ended in February 2026. This page isn't an offer of any token." },
  { path: '/$402', load: () => import('@/app/$402/page'), today: ['where nodes earn tokens by performing useful work', 'Receive $402 tokens', '0% pre-mine. 100% mined via Proof of Indexing.', 'Earn $402 for every block you index correctly.'], says: 'More lines about earning $402 and about how it was distributed' },
  { path: '/401', load: () => import('@/app/401/page'), says: "The encrypted ID is kept in our own database, and the system is designed to write only its fingerprint to the blockchain. New identities aren't being written to the blockchain at the moment." },
  { path: '/402', load: () => import('@/app/402/page') },
  { path: '/403', load: () => import('@/app/403/page'), says: 'The $403 access rules described on this page were designed but never built. The page describes the idea, not a working service.' },
  { path: '/docs/domain-verification', load: () => import('@/app/docs/domain-verification/page') },
];

it('/token: the picture used when sharing it no longer says what the page has struck', () => {
  for (const f of ['opengraph', 'twitter']) expect(readFileSync(`app/token/${f}-image.tsx`, 'utf8')).not.toMatch(/pre-?mine|earn/i);
});

for (const p of PAGES) it(`${p.path}: every struck line says so in words, and nothing like them is left standing`, async () => {
  const html = renderToStaticMarkup(createElement((await p.load()).default as never)), box = html.slice(html.indexOf('<aside'), html.indexOf('</aside>')), rest = html.replace(box, '');
  const day = new Date(AMENDED_ON).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  expect(words(box)).toMatch(new RegExp(`Amendment 5, ${day}: (Some lines on this page were|One line on this page was) struck through on 8 December 2026\\. (They're|It's) now also marked so that screen readers and text searches can tell\\.`));
  // A class alone is invisible to a screen reader, a search engine and an AI.
  expect(rest).not.toMatch(/class="[^"]*line-through/);
  expect(rest.match(/Struck out: <\/span><del/g)!.length).toBe(rest.match(/<del/g)!.length);
  expect(rest).not.toMatch(/[A-Za-z.]<span class="sr-only">/);
  for (const [, n] of rest.matchAll(/href="#amendment-(\d)"/g)) expect(box).toContain(`id="amendment-${n}"`);
  const left = standing(rest);
  expect(left.match(/.{0,40}(dividend|\bstak(e|ing|er)|\bearn|profit|early buyer|resell|resale|secondary market|\btrade\b|bearer share|shareholder|\breward|remain valid|now minted|pre-mine).{0,40}/i)?.[0]).toBeUndefined();
  for (const line of p.today ?? []) { expect([line, words(rest).includes(line)]).toEqual([line, true]); expect([line, left.includes(line)]).toEqual([line, false]); }
  if (p.says) expect(words(box)).toContain(p.says); else expect(words(box)).not.toContain('with this amendment');
});

it('/whitepaper: only the print helper waits for the browser, so the server sends the paper and its amendments', () => {
  const page = readFileSync('app/whitepaper/page.tsx', 'utf8');
  expect(page.match(/<Suspense/g)).toHaveLength(1); expect(page).toContain('<Suspense fallback={null}><PrintWhenAsked /></Suspense>');
});

it('/x-protocol: the same corrected paper as b0ase.com and path401.com, numbered after this site\'s own amendments', async () => {
  const { content, data } = matter(readFileSync('docs/X-PROTOCOL-WHITEPAPER.md', 'utf8')), sha = (s: string) => createHash('sha256').update(s).digest('hex');
  // Without the marks, and our one note above the drawing, it's the old paper, letter for letter; with the standard's old number, it's the one on the chain.
  const plain = content.replace(/^The site owner's share and the indexer rewards in this drawing are struck out too: .*\n\n/m, '').replace(/^\n/, '').replace(/~~| \[\[A\d\]\]\(#A\d\)/g, '');
  expect(sha(plain.replace('BRC-116', 'BRC-114'))).toBe('f4770d86fea19f5731e3d58ef4b19ed6d433b64cebbabbe4220e910fe64b5d14');
  const html = renderToStaticMarkup(createElement((await import('@/app/x-protocol/page')).default)), box = html.slice(html.indexOf('<aside'), html.indexOf('</aside>')), rest = html.replace(box, '');
  (data.amendments as string[]).forEach((text, i) => expect(words(box)).toContain(`Amendment ${i + 5}, ${new Date(AMENDED_ON).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}: ${text}`));
  expect(words(box)).toContain('Some lines on this page were struck through on 8 December 2026.');
  expect(rest.match(/Struck out: <\/span><del/g)!.length).toBe(rest.match(/<del/g)!.length); expect(rest.match(/<del/g)!.length).toBe(content.match(/~~/g)!.length / 2 + 3);
  expect(rest).not.toContain('~~'); expect(rest).not.toMatch(/\(#A\d\)/);
  // The five lines struck on 8 December keep their old marks too, so that Amendments 2, 3 and 4 stay true of this page.
  const marks = (line: string) => [...rest.slice(rest.indexOf(line)).split(/<\/li>/)[0].matchAll(/\[A(\d)\]/g)].map((m) => Number(m[1]));
  expect(['Revenue share on strand mints', 'Tokens are tradeable', 'Cross-site purchasing power', 'More paywalled content → more users', 'More token demand'].map(marks)).toEqual([[2, 6], [3, 6], [3, 6], [4, 6], [4, 6]]);
  for (const [, n] of rest.matchAll(/href="#amendment-(\d)"/g)) expect(box).toContain(`id="amendment-${n}"`);
  expect(standing(rest)).not.toMatch(/token price|token demand|tradeable|freeze|revenue share|cannot be edited|earn \$40|earning|reward stream|PoW rewards|(indexing|evaluation) rewards|Creator \+ Site owner/i);
});

it('the card AI tools read promises no earnings, and the home page says it was reworded', async () => {
  const card = readFileSync('public/.well-known/mcp/server-card.json', 'utf8');
  expect(card).not.toMatch(/earn|revenue|\bROI\b|P&L|breakeven|profit/i); expect(JSON.parse(card).tools).toHaveLength(16);
  expect(words(renderToStaticMarkup(createElement((await import('@/app/page')).default)))).toContain("A file on this site that AI tools read said people could earn revenue. It's been reworded.");
});
