# How to explain the engine

React owns text and the display. The engine has no DOM, clock, storage or network access. Pass the same text and calendar year and you get the same results.

1. Split on CRLF, LF or CR. Keep the line number before skipping empty lines. Normalize only ASCII spaces/tabs at the edges and lowercase ASCII letters. Reject non-ASCII before interpreting segments. Unicode case folding can turn a different character into a valid letter.
2. Route by shape. A 21-character candidate gets CIN diagnostics even with a bad listing marker. Short hyphenated or letter-prefix candidates usually get LLP diagnostics. A guess only selects a validator. Use an explicit validator if the intended type is known.
3. Check length first to avoid shifted errors. For a full CIN, slice six fields and collect every independent error. Decode only accepted input. An unrecognized code is a separate review issue. Never use formatValid alone to imply registration.
4. A Map holds the first line per normalized string, including invalid strings. Keep later rows and point back to that line. Expected linear time in input size and memory for rows and distinct keys. Processing is synchronous. A worker can later run the same function for very large pastes.

Modify mappings in src/data after recording evidence. Keep tests with independent examples. 

## Frontend

InputPanel owns the textarea, counts nonblank lines and calls processBatch with indiaYear only on submission. Changing the input clears the previous batch so old results cannot be exported by mistake. The app holds rows in memory for the current view.

Results maintains search, filters and page state. The summary always represents the whole submitted batch. ExportActions receives all matching rows before pagination. ResultsTable renders at most 20 rows, with inline disclosures and a CSS mobile layout. ResultDetails reads the existing discriminated type, so it can only render company segments when decoded data exists.

The visual layer uses Tailwind utilities, scoped CSS classes, local Manrope under the included license, inline SVG icons and an original generated WebP architectural image. There are no new runtime packages. The desktop and mobile layout share one form and one results table.

## Frontend change inventory

Updated README.md, index.html, src/main.tsx, src/style.css, docs/architecture.md and docs/verification.md.

Added src/components/{Page,Icon,InputPanel,Results,ResultsTable,ResultDetails}.tsx, src/utils/{results,export}.ts, tests/frontend.test.ts and src/assets/{skyline.webp,manrope-latin-wght-normal.woff2,Manrope-LICENSE.txt}. Page contains Header, Hero, FormatGuide and Footer. Results includes the filters, summary cards and export actions.

The core and UI share line splitting. The year utility supplies the current Indian year. The lower limit in core/cin.ts is a checker policy.

The editor and batch processor use splitLines and isNonblank in core/batch.ts to agree on Windows, Unix and CR-only input. Blank means spaces or tabs only, including an empty string. Unicode whitespace stays visible to the validator. The original line excludes the separator.

The UI derives format text through utils/results.ts. Both the table and utils/export.ts use formatLabel. A warning on an otherwise accepted structure triggers review. Duplicate metadata has its own indicator. ExportActions ignores completion messages from older copy attempts when the matching rows change. An OS clipboard write already in progress cannot be cancelled.
