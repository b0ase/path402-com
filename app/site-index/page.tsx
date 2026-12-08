import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Site index — PATH402 research archive',
  description: 'Every page in the PATH402 research archive. PATH402 was retired on 8 December 2026.',
};

const SECTIONS: { name: string; pages: { path: string; title: string; description: string }[] }[] = [
  {
    name: 'Research archive',
    pages: [
      { path: '/', title: 'Home', description: 'What PATH402 was, and its status' },
      { path: '/whitepaper', title: 'Whitepaper', description: 'The original whitepaper, with amendments' },
      { path: '/whitepaper/academic', title: 'Academic paper', description: 'Formal write-up, with amendments' },
      { path: '/protocol', title: 'Protocol', description: 'Protocol notes, with amendments' },
      { path: '/docs', title: 'Documentation', description: 'Original integration docs, with amendments' },
      { path: '/docs/spec', title: 'Specification', description: 'Original protocol specification' },
      { path: '/docs/domain-verification', title: 'Domain verification', description: 'Original domain proof design' },
      { path: '/blog/dns-vs-sdk', title: 'DNS vs SDK', description: 'Blog post on HTTP 402 discovery' },
      { path: '/exec-summary', title: 'Executive summary', description: 'Original summary, with amendments' },
      { path: '/token', title: '$402 token', description: 'The mined PoW20 token, described plainly' },
      { path: '/$402', title: '$402 standard', description: 'Original $402 standard page' },
      { path: '/401', title: '$401', description: 'Identity research notes' },
      { path: '/402', title: '402', description: 'HTTP 402 notes' },
      { path: '/403', title: '$403', description: 'Securities-layer research notes' },
      { path: '/x-protocol', title: 'X protocol', description: 'DNS discovery research notes' },
    ],
  },
  {
    name: 'Machine-readable',
    pages: [
      { path: '/llms.txt', title: 'llms.txt', description: 'Plain-text summary for AI agents' },
      { path: '/sitemap.xml', title: 'Sitemap', description: 'XML sitemap' },
      { path: '/robots.txt', title: 'robots.txt', description: 'Crawler rules' },
    ],
  },
];

export default function SiteIndexPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white font-mono">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tighter mb-3">SITE INDEX</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10 text-sm">
          PATH402 was retired on 8 December 2026. These pages are kept as a research archive. Nothing here is offered.
        </p>
        {SECTIONS.map((section) => (
          <section key={section.name} className="mb-10">
            <div className="section-label">{section.name}</div>
            <ul className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800">
              {section.pages.map((page) => (
                <li key={page.path}>
                  <Link href={page.path} className="block p-4 hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors">
                    <div className="text-sm font-bold">{page.title}</div>
                    <div className="text-xs text-zinc-500">{page.description}</div>
                    <code className="text-[10px] text-zinc-400">{page.path}</code>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
