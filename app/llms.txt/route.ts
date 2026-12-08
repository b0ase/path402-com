import { NextResponse } from 'next/server'

const LLMS_TXT = `# PATH402 (research archive)

> PATH402 was a research project into tokenised URL paths and paid content serving. It was retired on 8 December 2026 and is kept as a research archive. Nothing on this site is offered or sold.

## Status

- Retired: 8 December 2026.
- Path tokens and domain tokens: retired.
- Staking, dividends, revenue sharing and serving rewards: retired. No shares, equity, ownership, returns or investment of any kind are offered.

## $402

$402 is a mined PoW20 BSV-21 token with a supply of 21,000,000. It carries no rights.
We don't sell it, price it, run a market for it or recommend it.
The mining software stays open source: https://github.com/b0ase/path402

## Archived research

- Whitepaper: https://path402.com/whitepaper
- Academic paper: https://path402.com/whitepaper/academic
- Protocol notes: https://path402.com/protocol
- Documentation: https://path402.com/docs
- Specification: https://path402.com/docs/spec

Archived pages carry numbered, dated amendments. Lines that described retired features are struck through, not deleted.

## Contact

- Email: hello@b0ase.com
`

export async function GET() {
  return new NextResponse(LLMS_TXT, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
