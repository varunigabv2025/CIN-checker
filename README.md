# CIN and LLPIN Checker

[Open the live checker on Vercel](https://cin-checker-zeta.vercel.app/)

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

Use Node.js 24 and npm. Clone the repository and start Vite.

```sh
git clone https://github.com/varunigabv2025/CIN-checker.git
cd CIN-checker
npm ci
npm run dev
```

Open the local address printed by Vite. Try these four lines, including the blank line.

```text
U74140DL2015OPC284935

aaa-0001
AAA-0001
```

Line 1 encodes an unlisted Delhi one-person company and the year 2015. Line 3 is an LLPIN. Line 4 has duplicateOf equal to 3. In all cases registrationVerified is false, meaning no lookup was attempted.

## Testing and deployment

Run these from the repository root after installing dependencies.

```sh
npm run typecheck
npm test
npm run build
npm exec -- vite preview
```

Type checking uses strict TypeScript. Vitest covers the engine, reference-code warnings, line handling, duplicates, filters and CSV protection. The [pre-deployment audit](docs/final-audit.md) records separate browser checks. The audit archive and its temporary test harnesses are kept outside this repository.

For a quick browser check, load the sample and validate. Expect eight entries, six valid formats, two invalid formats, one row with warnings and one duplicate. Select **Warnings only** and download CSV. It should contain one data row with two warnings.

The existing Vercel project builds the React application from the repository root on `main`. Use the Vite preset, `npm run build` and the `dist` output directory. No API keys, database or server functions are needed. Keep generated files out of Git.

## Architecture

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

## Research limits and review flags

**Valid format — Needs review** means the characters pass the format checks, but one or more codes need confirmation. These rows count once under valid formats and once under warnings. Duplicate counts are separate. Copy and CSV carry the same review label.

The local tables are incomplete. CG, UT and SK rely on secondary sources. Government references disagree on FLC, so the checker leaves its label unresolved. Industry and registration digits are checked for shape only. LLPINs do not encode a state or incorporation year. See the [source review](docs/research.md).

The 1850 lower year limit is a local plausibility choice based on legislative history. No official minimum CIN year was established. Earlier records require independent review.

## FileSure submission

Both genuine, unedited AI conversation exports and a video demonstration are mandatory. The ai-chats directory contains instructions only. The audited package does not include either submission item.
