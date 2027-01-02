import { expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AMENDED_ON } from '@/lib/amended-on';
import DocsPage from '@/app/docs/page';

const words = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ').trim();

it('/docs: nothing promises a return, a profit or earnings any more, and nothing was cut', () => {
  const html = renderToStaticMarkup(createElement(DocsPage)), box = html.slice(html.indexOf('<aside'), html.indexOf('</aside>')), rest = html.replace(box, '');
  const day = new Date(AMENDED_ON).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  expect(words(box)).toContain(`Amendment 5, ${day}: Lines that promised returns, profit or earnings`); expect(box).toContain('id="amendment-5"'); expect(words(box)).toContain('were struck through on 8 December 2026. They');
  const struck = [...rest.matchAll(/<del[^>]*>([\s\S]*?)<\/del>/g)].map((m) => words(m[1])).join(' | ');
  for (const line of ['Eventually operating at profit', 'mathematically guarantee', 'positive returns', 'Key insight: Every buyer except the last achieves positive ROI.', 'Early buyers', 'Buy early:', 'Agent Strategy Tips', 'Monitor ROI:', 'earn revenue', 'Self-Funding Agents']) expect([line, struck.includes(line)]).toEqual([line, true]);
  expect(words(rest.replace(/<del[^>]*>[\s\S]*?<\/del>/g, ''))).not.toMatch(/guarantee|profit|\bearn|\bROI\b|positive return|early buyer|buy early|undervalued|cheapest|revenue that flows/i);
  // Said in words too: a class alone is invisible to a screen reader, a search engine and an AI.
  expect(rest).not.toMatch(/class="[^"]*line-through/);
  expect(rest.match(/Struck out: <\/span><del/g)!.length).toBe(rest.match(/<del/g)!.length);
});
