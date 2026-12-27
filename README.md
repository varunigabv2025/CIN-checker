# CIN-checker

## CIN and LLPIN format checker

A client-side React application for checking Indian corporate identifiers in batches. Built as an independent internship assignment. No sign-in, remote lookups, analytics or server storage.

## Review the interface

- Paste one CIN or LLPIN per line or use **Load Sample** to replace the editor with eight examples. Choose **Validate Identifiers** or press Ctrl/Command + Enter. Clear removes the input and results.
- Review totals for the full batch. Warnings and duplicate counts overlap with validity counts. The first occurrence is excluded from the duplicate count.
- Search, combine filters and move through 20 results per page. Company and LLP filters include only valid formats. Choose Unconfirmed for invalid entries.
- Open Details to compare the original and normalized text, find all issues and inspect decoded CIN segments. The table switches to compact records on narrow screens.
- Copy results or download CSV for all filtered matches, including other pages. CSV quotes text and prefixes potentially executable or numeric text with an apostrophe. Some spreadsheet readers display this marker. Import code columns as text. Clipboard restrictions may require using the download instead.
- The Format Guide includes primary sources. Opening a reference link is optional. The app bundles its font, icons and skyline locally.

Format validation only. Company registration and current corporate status are not independently verified.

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
- src/main.tsx connects reusable components in src/components. The results and export utilities live in src/utils. See [architecture](docs/architecture.md).
- tests covers the exported functions and batch behaviour. ai-chats is reserved for actual exports.

A valid format does not establish identity, active status or current listing. Confirm with MCA when an actual registration matters.
