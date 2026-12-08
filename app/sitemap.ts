import { MetadataRoute } from 'next'

// PATH402 was retired on 8 Dec 2026. Only the research archive is listed.
const ARCHIVE_PATHS = [
  '',
  '/whitepaper',
  '/whitepaper/academic',
  '/protocol',
  '/docs',
  '/docs/spec',
  '/docs/domain-verification',
  '/blog/dns-vs-sdk',
  '/exec-summary',
  '/token',
  '/$402',
  '/401',
  '/402',
  '/403',
  '/x-protocol',
  '/site-index',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://path402.com'
  const lastModified = new Date('2026-12-08')
  return ARCHIVE_PATHS.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified,
    changeFrequency: 'yearly' as const,
    priority: p === '' ? 1 : 0.5,
  }))
}
