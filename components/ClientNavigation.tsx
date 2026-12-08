'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeProvider';

// PATH402 was retired on 8 Dec 2026: the nav only reaches the research archive. No wallet connect.
const NAV_ITEMS = [
  { href: '/', label: 'PATH402' },
  { href: '/whitepaper', label: 'WHITEPAPER' },
  { href: '/protocol', label: 'PROTOCOL' },
  { href: '/docs', label: 'DOCS' },
  { href: '/token', label: 'TOKEN' },
];

export function ClientNavigation() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black sticky top-0 z-50">
      <div className="w-full px-4 md:px-8">
        <div className="flex items-center h-12 border-x border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center h-full gap-0 overflow-x-auto scrollbar-hide">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-6 h-full flex items-center text-[10px] uppercase tracking-[0.2em] font-mono font-bold transition-colors whitespace-nowrap ${isActive
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-50 dark:bg-zinc-900/10 text-zinc-500 hover:text-black dark:hover:text-white'
                    } border-r border-zinc-200 dark:border-zinc-800`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="ml-auto flex items-center h-full flex-shrink-0 px-2">
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] font-mono font-bold text-zinc-400 px-4">
              Research archive
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
