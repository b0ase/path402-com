import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { retired } from '@/lib/retired';

/**
 * X Protocol Proxy
 *
 * Handles host-based routing AND x402 subdomain tenant extraction.
 *
 * CNAME pattern: x402.npgx.website → path402.com
 * Host header will be: x402.npgx.website
 * Extracted domain: npgx.website
 */

// RETIRED 18 Nov 2026 (security), narrowed 8 Dec 2026 (PATH402 retired as a research project): every /api route
// answers 410 except the read-only public GETs below. Exact paths, GET only; anything else (other methods, encodings,
// trailing slashes, new routes) is refused. Deleted routes are refused here too.
// /api/token/onchain: read-only chain state for the mined PoW20 token; 402-network-explorer reads it. No price.
// (8 Dec 2026: /api/token/stats, /api/price/bsv and /api/tokens were closed: they priced $402 or listed path tokens.)
const OPEN_API_GETS = new Set([
  '/api/token/onchain',
]);

function isRetiredApiRequest(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;
  // Decide "is this /api?" on a decoded, lower-cased copy so /API/... or /%61pi/... can't slip past; the allowlist
  // itself matches the raw path exactly, so those variants are refused.
  let path: string;
  try {
    path = decodeURIComponent(pathname).toLowerCase();
  } catch {
    return true;
  }
  if (path !== '/api' && !path.startsWith('/api/')) return false;
  return !(request.method === 'GET' && OPEN_API_GETS.has(pathname));
}

export function proxy(request: NextRequest) {
  if (isRetiredApiRequest(request)) return retired();
  const { pathname } = request.nextUrl
  const host = request.headers.get('host') || ''

  // Extract tenant domain from x-protocol subdomains
  const xMatch = host.match(/^x40[123]\.(.+)$/)
  if (xMatch) {
    const response = pathname === '/'
      ? NextResponse.rewrite(new URL('/402', request.url))
      : NextResponse.next()

    response.headers.set('x-tenant-domain', xMatch[1])
    response.headers.set('x-protocol-layer', host.startsWith('x402') ? 'x402' : host.startsWith('x401') ? 'x401' : 'x403')
    return response
  }

  // Legacy host-based routing (root path only)
  if (pathname === '/') {
    if (host.includes('path401')) {
      return NextResponse.rewrite(new URL('/401', request.url))
    }
    if (host.includes('path403')) {
      return NextResponse.rewrite(new URL('/403', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
