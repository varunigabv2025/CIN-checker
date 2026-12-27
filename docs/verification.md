# Verification on 27 December 2026

Node 24.24.0, npm 11.21.3. Final local run after formatting.

| Check | Result |
|---|---|
| npm run typecheck | tsc --noEmit exited successfully |
| npm test | Vitest 4.1.12 passed 54 of 54 tests in 3 files, 1.48 s |
| npm run build | Vite 7.3.8 built 36 modules in 3.04 s |
| Local production browser check | Passed using temporary headless Chromium and Playwright outside the project |

The browser check served dist locally and entered a padded lowercase LLPIN, blank line, CAG company example, duplicate LLPIN and a Unicode dash. It checked four returned rows, absent LLP details, Delhi decoding, the first-line duplicate pointer, the Unicode error and absence of page errors. The system launcher lacked a binary, so a temporary Chromium executable was used.

The 20,000-row test checks correctness in Vitest. It does not measure browser responsiveness or memory. The temporary form renders only the first 100 rows.

## Frontend verification • 28 December 2026

The integrated interface supersedes the temporary form above. The existing 54 engine tests and 12 additional frontend utility cases passed (66/66 in four files, Vitest 4.1.12). The TypeScript check passed and Vite 7.3.8 built 44 modules in 2.88 seconds.

Local Chromium checks used Playwright outside the project with the production bundle. Checked the empty state, keyboard submission and row disclosure, lowercase and padded input, the six decoded segments, single LLPIN, mixed sample, duplicates, two warnings on one entry and four simultaneous errors. Checked search, intersecting filters, reset, copy confirmation, a downloaded CSV parsed for quoted text, leading zeros and a formula prefix, a Unicode dash and a 50,000-character invalid line. Tested page widths from 320 to 1440 pixels. No horizontal page overflow was observed at the tested widths.

An earlier automated fill of 20,000 lines timed out before validation. The final version handles large clipboard pastes in a single update. A Chromium Ctrl+V test with 20,000 rows passed, including counts, pagination and finding the unique final identifier. This is a correctness check. Large edits and exports remain synchronous and can briefly tie up the tab.

The browser checks did not include physical mobile devices, assistive technology, Safari, Firefox or spreadsheet-specific imports. No registration lookup was attempted.
