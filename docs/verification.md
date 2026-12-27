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
