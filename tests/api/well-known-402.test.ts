import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

// The discovery documents were retired with PATH402 (8 Dec 2026): each answers 410 and reads nothing.
const DOCS = ['$402.json', 'ai-plugin.json', 'x402.json'];

describe('/.well-known discovery documents (retired)', () => {
  for (const doc of DOCS) {
    it(`${doc} answers 410 with the retired body`, async () => {
      const { GET } = await import(`@/app/.well-known/${doc}/route`);
      const res = await GET();
      expect(res.status).toBe(410);
      expect(await res.json()).toEqual({ error: 'retired', detail: 'PATH402 was retired on 8 Dec 2026.' });
    });

    it(`${doc} imports nothing but the retired helper`, () => {
      const src = readFileSync(`app/.well-known/${doc}/route.ts`, 'utf8');
      expect(src.match(/^import .*$/gm)).toEqual(["import { retired } from '@/lib/retired';"]);
      expect(src).not.toMatch(/process\.env/);
    });
  }
});
