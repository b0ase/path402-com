import type { NextConfig } from "next";

// PATH402 was retired on 8 Dec 2026. The product pages are gone; their old URLs go home permanently (308).
const RETIRED_PAGES = [
  'mint',
  'issue',
  'exchange',
  'market',
  'vending-machine',
  'portfolio',
  'wallet',
  'account',
  'registry',
  'library',
  'chat',
  'live',
  'settings',
  'identity',
  'b0x',
  'claw-miner',
  'download',
];

const nextConfig: NextConfig = {
  async redirects() {
    return RETIRED_PAGES.flatMap((p) => [
      { source: `/${p}`, destination: '/', permanent: true },
      { source: `/${p}/:path*`, destination: '/', permanent: true },
    ]);
  },
};

export default nextConfig;
