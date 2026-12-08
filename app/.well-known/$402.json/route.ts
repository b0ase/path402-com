import { retired } from '@/lib/retired';

// Retired 8 Dec 2026 with PATH402: this discovery document described path-token prices, the platform token sale,
// staking tiers and the x402 facilitator (closed since 18 Nov 2026).
export function GET() {
  return retired();
}
