import { NextResponse } from 'next/server';

/** One-line JSON body for every retired route (PATH402 retired 8 Dec 2026). */
export const RETIRED_BODY = { error: 'retired', detail: 'PATH402 was retired on 8 Dec 2026.' } as const;

/** 410 for every retired route. Takes no input and touches nothing. */
export function retired(): NextResponse {
  return NextResponse.json(RETIRED_BODY, { status: 410, headers: { 'Cache-Control': 'no-store' } });
}
