import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientNavigation } from "@/components/ClientNavigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const TITLE = "PATH402 — research archive";
const DESCRIPTION = "PATH402 was a research project into tokenised URL paths and paid content serving. Retired on 8 December 2026 and kept as a research archive. Nothing here is offered or sold.";

export const metadata: Metadata = {
  metadataBase: new URL('https://path402.com'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["PATH402", "HTTP 402", "research archive", "BSV", "PoW20"],
  authors: [{ name: "b0ase", url: "https://x.com/b0ase" }],
  creator: "b0ase",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://path402.com",
    siteName: "PATH402",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@b0ase",
    site: "@b0ase",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "llms-txt": "https://path402.com/llms.txt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="https://path402.com/llms.txt" title="LLMs.txt" />
      </head>
      <body className={`${inter.variable} ${mono.variable} ${orbitron.variable} font-mono antialiased`}>
        <ThemeProvider>
            <ClientNavigation />
            {children}

            {/* Footer */}
            <footer className="border-t border-zinc-200 dark:border-zinc-800 py-16 mt-20 bg-white dark:bg-black">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                    <h3 className="font-bold mb-4 text-zinc-900 dark:text-white text-sm uppercase tracking-widest">PATH402</h3>
                    <p className="text-zinc-500 text-sm">
                      PATH402 was a research project, retired on 8 December 2026. Nothing here is offered or sold.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-600 mb-4 uppercase tracking-widest">Resources</h4>
                    <ul className="space-y-2 text-sm">
                      <li><Link href="/docs" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">Documentation</Link></li>
                      <li><Link href="/whitepaper" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">Whitepaper</Link></li>
                      <li><a href="https://github.com/b0ase/path402" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-600 mb-4 uppercase tracking-widest">Archive</h4>
                    <ul className="space-y-2 text-sm">
                      <li><Link href="/token" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">$402 (PoW20)</Link></li>
                      <li><Link href="/protocol" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">Protocol notes</Link></li>
                      <li><Link href="/site-index" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">Site index</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-600 mb-4 uppercase tracking-widest">Contact</h4>
                    <ul className="space-y-2 text-sm">
                      <li><a href="mailto:hello@b0ase.com" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">hello@b0ase.com</a></li>
                      <li><a href="https://t.me/b0ase_com" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">Telegram</a></li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-zinc-200 dark:border-zinc-800 mt-12 pt-8 text-center text-zinc-400 dark:text-zinc-600 text-xs uppercase tracking-widest">
                  © 2026 b0ase. Open BSV License v4.
                </div>
              </div>
            </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
