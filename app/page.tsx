import Link from "next/link";
import { Amendment } from '@/components/ResearchArchive';

// PATH402 was retired on 8 Dec 2026. The home page says so plainly and points at the research archive.
// Wording rule: $402 is described only as a mined PoW20 BSV-21 token that carries no rights. Nothing about its value,
// price, scarcity or prospects.

const TOKEN_ID = '294691e2069ce8f6b9a1afd1022c6d32f8b30cb24c07b6584385bd6066e95502_0';

const ARCHIVE = [
  { href: '/whitepaper', title: 'Whitepaper' },
  { href: '/whitepaper/academic', title: 'Academic paper' },
  { href: '/protocol', title: 'Protocol notes' },
  { href: '/docs', title: 'Documentation' },
  { href: '/docs/spec', title: 'Specification' },
  { href: '/blog/dns-vs-sdk', title: 'DNS vs SDK (blog post)' },
  { href: '/site-index', title: 'Every archived page' },
];

export default function Home() {
  return (
    <main className="min-h-[70vh] bg-white dark:bg-black text-zinc-900 dark:text-white font-mono">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="section-label">Research archive</div>
        <h1 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-6xl font-black tracking-tighter mb-8">
          PATH402
        </h1>

        <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
          PATH402 was a research project into tokenised URL paths and paid content serving.
        </p>
        <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-12">
          It was retired on 8 December 2026 and is kept as a research archive. Nothing on this site is offered or sold.
        </p>

        <Amendment n={1}>A file on this site that AI tools read said people could earn revenue. It&apos;s been reworded.</Amendment>

        <section className="mb-12">
          <div className="section-label">$402</div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
            $402 is a PoW20 BSV-21 token with a supply of 21,000,000, created by mining. It carries no rights.
          </p>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
            We don&apos;t sell it, price it, run a market for it or recommend it. The mining software stays open source
            on{' '}
            <a href="https://github.com/b0ase/path402" className="underline underline-offset-4 hover:text-zinc-500">
              GitHub
            </a>
            .
          </p>
          <p className="text-[11px] text-zinc-500 break-all">Token ID: {TOKEN_ID}</p>
        </section>

        <section>
          <div className="section-label">Archived research</div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
            The archived pages carry numbered, dated amendments. Lines that described retired features are struck
            through, not deleted.
          </p>
          <ul className="border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
            {ARCHIVE.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors"
                >
                  <span>{item.title}</span>
                  <span className="text-zinc-400">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
