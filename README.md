# CIN-checker

## FileSure assignment • CIN and LLPIN checker

A browser-only TypeScript engine with a temporary React form to inspect JSON. No external services, sign-in or persistent storage. The form previews 100 rows. The engine returns every nonblank row.

## Run locally

Use Node 24 and npm. From the project root run

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

Open the local address printed by Vite. Try these four lines, including the blank line.

```text
U74140DL2015OPC284935

aaa-0001
AAA-0001
```

Line 1 is an unlisted Delhi one-person company from 2015. Line 3 is an LLPIN. Line 4 has duplicateOf equal to 3. In all cases registrationVerified is false, meaning no lookup was attempted.

## Walkthrough for an interview

The browser passes the pasted string and year into one function.

```ts
import { processBatch } from './src/core'
const rows = processBatch('U74140DL2015OPC284935\nAAA-0001', 2026)
```

Read the CIN left to right as U / 74140 / DL / 2015 / OPC / 284935. Fixed positions let us explain exactly which segment failed. Change the last digit to O to get REGISTRATION_DIGITS. Change DL to ZZ to get UNKNOWN_STATE. In that second case the letters fit the format but the state label stays null. Always show warnings alongside the format result.

- src/core/index.ts exports the functions. validateIdentifier checks a single line. validateCIN and validateLLPIN force a particular format. decodeCIN returns null on failure. Use validateCIN when warnings matter.
- src/types/index.ts defines the result. On failed checks entity is only a routing guess. details is available exclusively for a passing CIN.
- src/data contains code labels. Read [research](docs/research.md) before adding codes or changing year policy.
- src/utils/year.ts supplies the Indian calendar year. Tests pass a fixed year so they still work next January.
- src/main.tsx is a manual test form. src/components is reserved for the future design. See [architecture](docs/architecture.md).
- tests covers the exported functions and batch behaviour. ai-chats is reserved for actual exports.

A valid format does not establish identity, active status or current listing. Confirm with MCA when an actual registration matters.
