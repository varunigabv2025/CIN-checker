# CIN and LLPIN Checker | Pre-submission audit

28 December 2026 · Independent FileSure internship assignment · Local candidate

## 1. Executive summary

**Deployment — CONDITIONALLY READY. FileSure submission — NOT READY.** 111 Vitest cases and 52 named Chromium workflow checks passed. Seven application fixes were reproduced against the original and corrected builds. The candidate passed a targeted Chromium, Firefox and WebKit comparison. Actual Safari remains untested. The mandatory unedited AI exports and demonstration video are absent. No commit, push or deployment was made.

The previous “160” was the sum of 108 automated Vitest cases and 52 named checks in one automated Chromium workflow. Those are different units. No manual reviews, axe rules or repeat runs belong in that number. Section 14 separates the runs and describes the current evidence.

The baseline was the source snapshot corresponding to main at `02d4c1b40e2561b46dac20ed34490de625b53bcd`. The public Vercel index, script, CSS, skyline and font matched the pre-change build byte for byte (live.txt). Corrected runs used local production previews. The audit archive contains the project under filesure and supporting scripts, JSON, screenshots and command transcripts under evidence. Log names below refer to evidence/logs. Older verification notes describe earlier builds.

## 2. Assignment compliance matrix

Paths are relative to src unless prefixed by tests. W refers to the Chromium workflow, X to last-extra.txt and P to the probe. The prior logs use last- and the follow-up uses target- and release-final- prefixes. The original audit is preserved under evidence/target for provenance. This report supersedes its submission guidance.

| Requirement | Implementation | Evidence | Status |
|---|---|---|---|
| Multiple mixed lines | components/InputPanel.tsx and core/batch.ts | W physical lines 1,3–8, mixed CRLF/LF | PASS |
| Format decision | core/cin.ts and core/llpin.ts | tests/cin.test.ts, input.test.ts, audit.test.ts | PASS |
| Specific reasons | core/input.ts, validators, components/ResultDetails.tsx | W four independent errors, P separator diagnostics | PASS |
| Company or LLP | core/input.ts, utils/results.ts | W filters and Unconfirmed for malformed input | PASS |
| Listing | core/cin.ts | L and U fixtures, W LLP fields | PASS |
| State where encoded | data/states.ts, core/cin.ts | W Delhi, tests/audit.test.ts historic and regional examples | PASS |
| Incorporation year | utils/year.ts, core/cin.ts | India rollover test, W decoded 2015 | PASS |
| Company classification | src/data, core/cin.ts | 12 code fixtures, unknown and ambiguous cases | PASS |
| Empty, incorrect and very long input | InputPanel, core/batch.ts | W empty, whitespace, 100,000 characters and next valid row | PASS |
| Desktop and mobile layout | style.css, components/ResultsTable.tsx | W seven viewport checks and screenshots | PASS |
| New user guidance | components/Page.tsx and InputPanel | W sample, instructions and guide, X keyboard disclosures. No first-time user study | PARTIAL |
| Mandatory genuine, unedited AI conversation exports | ai-chats/ | Directory contains README.md only | FAIL |
| Mandatory video demonstration | Submission materials | No demonstration supplied or included | FAIL |

The state and classification rows cover supported decoding and explicit fallback. Exhaustive code coverage remains PARTIAL.

## 3. Research verification findings

[Research notes](research.md) contain example URLs and the per-state table. The audit compared the mappings with government publications, observed identifiers and indexed records. See links.json for all 46 original probes, indexed.json for follow-up leads and alternate.json for a failed replacement.

| Question | Finding | Status |
|---|---|---|
| CIN structure | [ASI §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) and [MoSPI](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) support 21 positions. L/U at 1, industry digits 2–6, state letters 7–8, year 9–12, ownership letters 13–15, registration digits 16–21. A public company can be unlisted. | PASS |
| Industry and registration | Keep five and six digits respectively. The manual references NIC-2004. No catalogue lookup, checksum or allocation test. Leading zeros survive decoding. | PASS |
| Ownership | ASI supports PLC, PTC, GOI, SGC, NPL, ULL, ULT, GAP, GAT, FTC and FLC. [CAG Annexure XXII](https://www.cag.gov.in/uploads/download_audit_report/2021/13_Annexures-061c1b9cd751e70.53281461.pdf#page=50) ties OPC to the Delhi example. ASI and the directly retrieved FIU manual disagree about FLC, so its label stays null with a warning. | PARTIAL |
| Geography | 41 entries. Keep recorded DD and DN despite merger, PN/MH and TZ/TN regional differences, OR, CT, UR, TG and TS. No inferred conversion by year. CG, UT and SK have only secondary support and trigger warnings. Occurrences cannot establish transition dates. | PARTIAL |
| Year | Four digits are documented. 1850 through the supplied India year inclusive is a local plausibility policy. The [court history](https://api.sci.gov.in/supremecourt/2020/212/212_2020_31_1503_27229_Judgement_26-Mar-2021.pdf#page=104) supports historical context only. A legitimate earlier record could be rejected. | PARTIAL |
| LLPIN | Indexed [MCA registrations](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) show AAA-0001 and AAA-0010. Three ASCII letters, hyphen and four digits is the displayed convention. No proof that 0000 or 9999 is issued. No state, year or listing can be inferred. | PARTIAL |
| All references accessible | Originally two of four guide links returned usable PDFs. Both MCA destinations returned 403. The www FIU 200 response was not the PDF. ASI, CAG, court, secondary guide and merger probes found the target text. | FAIL |

In the original run, of 38 state examples, ten exact identifiers were found in fetched text, eleven HTTP 200 responses lacked an extractable match, twelve returned 503, three 500, one 403 and one 404 (Assam). Indexed leads for the other 28 are weaker evidence. The alternate Assam PDF also returned 404. Scans, changing URLs and access controls can affect the results. These observations do not establish permanent outages.

### Targeted evidence recheck

- **Year — PARTIAL.** The Supreme Court at paragraph 15.16 identifies Act XLIII of 1850 as early legislation concerning registration of joint stock companies. That explains the choice of 1850. It establishes no lower bound for a modern CIN. ASI specifies four digits. No official MCA minimum was found. The local policy still rejects 1849 and accepts 1850. Only the diagnostic and guide wording changed. The upper bound uses the current calendar year in India. A rejected historical entry warrants independent review.
- **Company codes — PARTIAL.** [ASI 2024–25, p. 25](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) and [FIU manual, p. 70](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) both downloaded as PDFs. ASI describes FLC in terms of foreign ownership, FIU in terms of financial leasing. No precedence was established. FLC keeps a warning and a null label. FTC retains a broad foreign-linked private label. CAG independently supports OPC. No company type was added.
- **Guide links — PARTIAL.** The [NSWS user guide, p. 8](https://www.nsws.gov.in/s3fs/2022-05/Fill%20Common%20Registration%20Form.pdf#page=8) gives AAB-4321 as an example. This government PDF replaces the inaccessible MCA list in the interface. Together with ASI and CAG, three of the four current guide destinations yielded readable documents. The registry search returned 403. A reference manual cannot replace live registry verification.
- **State evidence — PARTIAL.** Of the original 38 examples, the repeat fetch found 11 exact identifiers and 10 other HTTP 200 responses without a text match. The other 17 returned 12 × 503, 3 × 500, 1 × 403 and 1 × 404. DD and TS matched directly. DN and UR produced PDFs without an exact text match. CT, TG, OR, PN and TZ returned 503. These entries remain recorded examples with incomplete corroboration. CG, UT and SK remain secondary-only and generate review warnings. The Assam replacement on MCA returned 403. None of these access results establishes that an identifier is invalid.
- Probe results are in evidence/target/refs.json and alternates.json. A text match confirms occurrence only. The first India Code response did not supply the requested PDF. No statutory conclusion relies on that response.

**Decision on U12345ZZ2020XYZ000123.** U, 12345, ZZ, 2020, XYZ and 000123 fit the six fields. No exhaustive registry codebook was established. The state and ownership labels remain unknown. The result now reads **Valid format — Needs review** with UNKNOWN_STATE and UNKNOWN_TYPE. It contributes one valid format and one affected warning row. It proves nothing about registration. A digit in the state field would instead be a structural error.

## 4. Architecture review

PASS for separation and deterministic processing. The UI calls processBatch(value, indiaYear(new Date())) on submission. India time comes from Intl with Asia/Kolkata. The engine accepts an explicit year. Strict TypeScript and the result types separate usable details from failures. Public exports are in core/index.ts. Reference data and exports are separate from React.

For example, line 1 containing padded lowercase u74140dl2015opc284935 keeps its original text. ASCII trimming and uppercase conversion produce U74140DL2015OPC284935. The length selects the CIN validator. It checks each segment, then decodes U, 74140, DL, 2015, OPC and 284935. A per-batch Map records the first normalized occurrence. Results displays Unlisted, Delhi, 2015 and One person company. ResultDetails uses the same decoded values. The CSV uses the same field and format helpers.

A routing guess never confirms a failed row. Invalid lengths stop segment analysis to avoid misleading offsets. Structurally ambiguous text can receive a general diagnostic. No correction of lookalikes occurs. The small components, explicit issue codes and shared filters make new mappings straightforward to test. Source review found no unused runtime package. No full dead-code analysis or React profiler run was performed. Memoized filtering and totals avoid redoing both on page changes. Large edits and submissions still run on the main thread.

## 5. Validation test results

PASS. The original 66 tests were preserved. The original audit added 42 cases. The follow-up added a policy-message case and two secondary-state cases. The fixtures were constructed using explicit expectations written from segment positions, source examples and local policy. Synthetic fixtures do not assert that any entity exists.

| Fixture or group | Independent expectation and observation |
|---|---|
| L00000TN2026PLC000000 with reference year 2026 | Listed, Tamil Nadu, zeros kept as digits. No serial allocation claim. |
| Twelve ownership fixtures | Expected labels specified separately from application tables. FLC requires review. |
| X12A45ZZ2027XYZ0000O1 at 2026 | Four errors, two warnings, null details. |
| AAA-0000, ZZZ-9999, padded lowercase | Accept shape. Reject omitted separator, wrong counts, swapped letters/digits, Unicode lookalikes and invisible characters. |
| Whitespace, CRLF, CR, LF and invalid repeats | Original line positions retained. Repeated calls match even after mutating a previous result. |
| Year boundaries, missing or extra characters, malformed segments | Original CIN suite and rollover test cover 1850, upper boundary, future year, wrong length, listing and each segment. |
| Stress | Unit suite retained 20,000 rows. Browser exported 10,000 and expanded a 100,000-character line. |

## 6. Frontend functionality results

PASS for local interactions. W exercised the empty alert, clear, sample, live count, gutter, keyboard submit, repeated validation, edit invalidation, search, intersecting entity, format and warning filters, reset, disclosure, CSV, copy and navigation. The seven-row batch yielded 5 valid, 2 invalid, 1 with warnings and 1 duplicate. Line 4 referred to line 3. The warning row contained two warnings. The sample yielded 8/6/2/1/1. All totals came from rows. Only the example input is predefined.

W checked the six CIN segments, unconfirmed invalid rows and the LLP explanation. LLP listing and company type say “Not applicable”. State and year say “Not encoded in LLPIN”. X exercised single identifiers, back to top, the brand, both guide disclosures and consecutive pages 1–20, 21–40 and 41–45 with Previous. Guide destinations matched the documented URLs. External availability is covered in section 3.

## 7. Browser test results

The original workflow recorded PASS in headless Chromium 138.0.7204.0 using Playwright on a Vite production preview. W recorded 52/52 named checks and zero page errors. Probe, performance, navigation and offline smoke runs are additional evidence, excluded from the 52. See evidence/images/before-review.png, after-review.png, final-home-*.png and final-rows-*.png. The standalone HTML also loaded and validated the sample from disk (offline.txt).

### Browser compatibility and standalone parity

The targeted run in compat2.txt used Chromium 138.0.7204.0, Firefox 153.0 and Playwright WebKit 26.5 on Linux. Each ran the same scenario for the archived audited version and the follow-up candidate, first via local HTTP and then directly from an HTML file. The 12 executions represent repetitions of one scenario. They do not constitute 12 independent test specifications.

| Engine | Archived HTTP and file | Updated HTTP and file | Coverage |
|---|---|---|---|
| Chromium | PASS | PASS | Full named workflow plus parity |
| Firefox | PASS | PASS | Targeted parity |
| WebKit | PASS | PASS | Targeted parity |
| Safari on Apple hardware | NOT TESTED | NOT TESTED | No Safari session |

The parity script checks an empty submission, sample, editing, physical lines, nine mixed results, both sides of the year boundary, unknown and disputed codes, duplicates, error details, filtering, real CSV download, search, mobile overflow, clearing, pagination and guide navigation. Clipboard permissions and the complete viewport sweep were tested separately in Chromium only.

The original CIN-Checker-Audited.html contains the exact original Vite module. The revised standalone contains the exact revised Vite module. The script asserts byte equality before opening a browser, then compares hashes of the table, expanded text and filtered CSV for each HTTP/file pair. The original and revised releases differ intentionally in the historical year diagnostic and guide links. There is no separate preview validator. The first comparison script altered an existing escape sequence before comparing. Its failed assertion is retained in compat.txt. Direct byte comparison fixed the harness. The final checks use the actual files in the archive.

## 8. Responsive design results

PASS for the measured elements. W checked document overflow, selected bounding boxes, input width, control height and scrolling to review details. No horizontal page overflow, detected clipping in the checked elements or overlaps in the measured groups. Very long unwrapped identifiers scroll inside the input. The skyline loaded locally.

| Viewport | Results | Summary rows | Button bottom in pixels | Minimum button height |
|---|---|---:|---:|---:|
| 1920 × 1080 | Table | 1 | 673 | 36 |
| 1440 × 900 | Table | 1 | 653 | 36 |
| 1280 × 720 | Table | 1 | 633 | 36 |
| 1024 × 768 | Table | 1 | 606 | 36 |
| 768 × 1024 | Cards | 2 | 606 | 36 |
| 390 × 844 | Cards | 3 | 642 | 44 |
| 320 × 568 | Cards | 3 | 665 | 44 |

At 320 × 568 the button requires vertical scrolling. It is visible immediately on the four desktop sizes. An early estimate suggested clipping at 320. The screenshot showed the entire identifier. The final check measures actual scroll width and client width.

## 9. Accessibility findings

**Automated — PASS for completed checks.** axe-core 4.14.1 initially found one heading-order violation in each expanded desktop and mobile snapshot. After the fix, the input view passed 41 rules and each expanded view passed 51 with zero reported violations. The extra mobile review scan also reported zero. Color contrast remained incomplete in axe. See before-axe-*.json, after-axe-*.json and final-axe-review-mobile.json.

**Manual and targeted checks — PARTIAL.** Source and screenshot review plus keyboard runs verified the skip link, visible outline, focus returning after an empty submission, focus on the result heading with hidden summary, labelled controls, alert/status text, Enter toggles and expanded content association. W checked reduced motion. Error and warning text accompanies icons. X measured a 44px mobile warning label. Actual spoken output and physical touch were NOT TESTED.

Contrast calculations found 8.05:1 for secondary text on the panel color and 11.66:1 for cyan against navy. Pixel sampling compared hero text with the image behind it. The initial opacity method affected compositing, so the repeat used transparent text and excluded small pixel changes. At 320px the subtitle measured approximately 4.29:1 before and 6.05:1 after (extras3.txt and last-extra.txt). Measured final hero samples exceeded 4.5:1 at all seven widths. This is a sample, not a full WCAG certification.

## 10. Performance measurements from the original audit

PASS for integrity at every measured size. Values are milliseconds except heap. See last-perf.txt and performance.json.

| Rows | Core | Paste | Submit | Repeat | Next | Search | CSV | Used JS heap MiB |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.0029 | 19 | 33.1 | 13.2 | — | 24.8 | 77 | 4.2 |
| 10 | 0.0265 | 38 | 24.7 | 24.2 | — | 23.7 | 102 | 5.6 |
| 100 | 0.27 | 28 | 20.8 | 24.7 | 33.9 | 25.7 | 91 | 5.6 |
| 1,000 | 2.7 | 51 | 28.9 | 22.3 | 26.3 | 25.5 | 79 | 11.3 |
| 10,000 | 21.6 | 298 | 60.4 | 33.9 | 26.4 | 25.7 | 306 | 15.8 |

Synthetic distinct CINs used a fixed 2026 core year. Core time is the median of five in-browser measurements, averaging loops for small inputs using a separate bundle of the same source. Submit includes validation and rendering through two animation frames. Repeat, Next and Search also span two frames. Each UI value is one observation. Paste includes reading back the value. Download includes automation overhead through file availability. Every downloaded original matched in order. No second page exists below 21 entries.

The 10,000-row CSV was 1,669,075 bytes. At most 20 result rows mounted. Initial JS heap was 3.0 MiB. End samples include prior runs and test instrumentation, so they cannot establish peak memory or leaks. Paste and export may briefly block interaction. There is no silent cap. For much larger workloads, profile with real devices before considering a worker.

Vite reported JS 246.55 kB (78.23 gzip), CSS 18.00 kB (5.55 gzip), local font 23.59 kB and WebP skyline 166.03 kB. Local resource timing for the image was about 7.4 ms. Remote mobile performance is unknown.

## 11. Security and privacy findings

PASS within tested scope. W rendered markup-like text literally and found zero subsequent network requests while processing data. Initial requests were the document and four local assets. Cookies, local and session storage and IndexedDB were empty after the workflow. Source inspection found no remote submission, raw HTML sink or persistence API. Optional research links involve external sites when opened. Clipboard and downloaded files leave the tab at the user's request.

W checked the 16 headers, one-row filtered clipboard and download parity, quotes, commas, Tamil characters, leading zeros and formula-like prefixes. Unit tests include embedded CRLF in a CSV cell, invisible characters and full-width prefixes. The app quotes text, doubles quotes and prefixes risky or digit-leading text with an apostrophe. Some importers show that marker. Explicit text import is advisable. P tested a delayed clipboard write and simulated denial of both clipboard paths. No claim is made about every spreadsheet importer.

npm audit reported zero known vulnerabilities (dependencies.txt). React and React DOM are the runtime dependencies. No dependency was added. Source review and a limited credential-pattern scan found no apparent secrets in the project files (public-scan.txt). Repository history, hosting settings and a penetration test were outside scope.

## 12. Bugs discovered

Zero Critical, zero High, three Medium and four Low. These are seven distinct application findings. External reference access failures are tracked separately in section 16.

| ID | Severity and feature | Reproduction | Expected | Observed before fix and cause |
|---|---|---|---|---|
| B01 | Medium, review status | Load Sample, validate, inspect line 4 and copy | Explicit review status in both | “Valid” with separate warnings, including plain Valid in CSV. Label depended only on formatValid. |
| B02 | Medium, stale copy feedback | Delay clipboard completion, copy eight, filter to one, complete | No outdated confirmation | “Copied 8” remained above one match. The previous promise updated current feedback. |
| B03 | Low, gutter | Enter one line | Only line 1 | Lines 1–3 remained because the placeholder minimum applied to real text. |
| B04 | Low, heading structure | Expand a company and run axe | Logical heading sequence | An h4 followed an h2 in the details. |
| B05 | Low, touch area | Inspect Warnings only at 320px | Comfortable mobile control | The label was only 22px tall. Shared control sizing omitted the checkbox label. This is a usability risk, not an asserted WCAG failure. |
| B06 | Medium, live count | Enter the mixed CRLF fixture with a blank Windows line in workflow.py | Seven identifiers before and after validation | Eight in editor, seven in results. Splitting only on LF left a carriage return that counted as text. |
| B07 | Low, mobile contrast | Measure the subtitle over the skyline at 320px | At least 4.5:1 for normal text | A bright area below the light end of the image overlay reduced sampled contrast to 4.29:1. |

## 13. Corrections implemented

| ID | Change and source | Verification |
|---|---|---|
| B01 | Shared formatLabel in utils/results.ts, utils/export.ts, components/ResultsTable.tsx, Results.tsx and Page.tsx. Amber review treatment in style.css. | PASS red.txt, last-tests.txt, baseline.txt versus P, before/after images |
| B02 | Discard stale completions using a request counter and cleanup in components/Results.tsx. | PASS baseline.txt race compared with P. Denial still offers download. |
| B03 | Use the real line count when populated in components/InputPanel.tsx. | PASS P single line and W scrolled line 8 |
| B04 | Use h3 in components/ResultDetails.tsx. Connect disclosure and detail row in ResultsTable.tsx. | PASS axe snapshots and W keyboard disclosure |
| B05 | Increase label target in style.css. | PASS baseline.txt 22px, X 44px |
| B06 | Share splitLines and isNonblank between core/batch.ts and components/InputPanel.tsx. Identical batch rules. | PASS count.txt, workflow.txt then W |
| B07 | Darken the narrow-screen skyline overlay in style.css. | PASS extras3.txt, X, pre-contrast-320.png and final-home-320.png |

Additional small changes keep empty results null in main.tsx and give narrow textarea text slightly more room. The validation predicates, year policy and reference tables remain unchanged.

**Changed project files** — README.md, docs/architecture.md, docs/research.md, src/main.tsx, src/style.css, src/core/batch.ts, src/utils/export.ts, src/utils/results.ts and src/components/{InputPanel,Page,ResultDetails,Results,ResultsTable}.tsx. New files are docs/final-audit.md and tests/audit.test.ts. Audit-only scripts and logs are outside the project.

### Reproduction against the original build

The targeted seven.py replay uses the original pre-fix production files and the corrected Vite preview, with the same Chromium actions for each. Log seven.txt contains both observations and seven explicit assertions. All seven passed. B01 compares the label in the table and CSV. B02 delays clipboard completion and switches to one match. B03 compares 1–3 with 1. B04 compares H4 with H3. B05 measures 22 and 44 pixels. B06 submits two entries separated by a Windows blank line and observes a count of three before and two after. B07 samples the same subtitle area at 320px and measures 4.29 then 6.05. B05 and B07 are targeted usability checks. This evidence is narrower than full accessibility certification.

## 14. Regression test results

The package defines dev, typecheck, test and build. Node 24.24.0 was used. Output and exit codes are in the logs. The table below records the original audit. Follow-up runs are listed separately.

| Check | Outcome | Evidence |
|---|---|---|
| npm ci using package-lock.json | PASS exit 0, 70 packages, npm proxy and esbuild script notices | install.txt |
| Baseline typecheck, tests, build | PASS exit 0, 66/66 in four files | base-type.txt, base-tests.txt, base-build.txt |
| New regression before fix | FAIL exit 1, 107 passed and one review export failure | red.txt |
| Initial mixed browser run | FAIL exit 1, 51 passed and one live count failure | workflow.txt, count.txt |
| npm run typecheck | PASS exit 0 | last-type.txt |
| npm test | PASS exit 0, 108/108 in five files | last-tests.txt |
| npm run build | PASS exit 0, Vite 7.3.8, 44 modules | last-build.txt |
| Local Vite dev and static production previews | PASS exit 0, sample dev smoke and 52/52 workflow checks | dev-smoke.txt, last-workflow.txt |
| Other browser runs | PASS exit 0 | last-probe.txt, last-extra.txt, last-perf.txt, offline.txt |
| Lint | NOT TESTED, no configured script | package.json |

Harness failures remain visible. initial-connection.txt records an unreachable localhost session, recovered by serving and testing in the same shell. performance.txt records incorrect JavaScript string escaping in the first benchmark. extras.txt records an attempt to screenshot an invisible element. The scripts were corrected and rerun. No existing assertion was removed to accommodate a product failure.

### Follow-up log reconciliation

The original last-tests.txt reports 108 tests across five files, with exit 0. last-workflow.txt has 52 distinct PASS labels, an empty failure list, no page errors and exit 0. Each label can group several conditions. This establishes what the earlier “160” covered. Manual source review, screenshot inspection and research are separate. Automated comparison runs, axe rules, observations and repeated exercises of the same path are not added to the Vitest total.

The intermediate target-tests.txt contains 109 passing tests after adding the year diagnostic check. The targeted workflow and axe probes also passed. The next run adds explicit cases for UT and SK. See the final run record below.

### Final run record

All command references in this table are relative to evidence/logs. Exit 0 was recorded for every row. Assertions and rule counts overlap across runs.

| Check | Result | Log |
|---|---|---|
| npm run typecheck | PASS | release-final-type.txt |
| npm test | PASS, 111 Vitest cases in five files, zero failures | release-final-tests.txt |
| npm run build | PASS, JS 246.67 kB and CSS 19.35 kB before compression | release-final-build.txt |
| Chromium workflow | PASS, 52 distinct named checks, zero failures, seven widths | release-final-workflow.txt and totals.txt |
| Seven original defects | PASS, seven paired assertions | release-final-seven.txt and isolated-seven.txt |
| Compatibility and parity | PASS, all 12 executions with equal output digests within each release | release-final-compat.txt |
| axe and clipboard | PASS for completed rules, no violations reported, contrast incomplete | release-final-probe.txt and isolated-probe.txt |
| Supplemental navigation and contrast | PASS for sampled elements | release-final-extra.txt |
| Stress and CSV | PASS, 10,000 originals in order, 41.9 ms core median, 65.9 ms submit, 263 ms export | release-final-perf.txt |
| Dependency advisory check | PASS, zero known vulnerabilities found | release-final-dependencies.txt |

The last performance run shared resources with other checks. Section 10 preserves the earlier timings. No latency guarantee is intended. The corrected standalone JavaScript SHA-256 is 92f5691a7cb1a6ada294fba99f4990db696e4ddfe02c23ec31b9c811b800aafe, identical to the build module. The prior module digest starts with b1b5fa23. Both are recorded in release-final-compat.txt.

Some repeated preview launches reported port 4197 occupied while the same build was already being served. The standalone parity comparison also passed on a clean preview start in compat2.txt. The updated test wrapper assigns its own port and checks each served file against dist. Isolated seven-fix and axe probes passed again. The WebKit runtime initially lacked shared libraries. Temporary test-only libraries resolved that dependency. None was added to the application.

## 15. Known limitations

Results establish format under the documented policy only. No registry check, live listing, ownership history or exhaustive allocation verification is provided. The current year depends on the device clock. A browser may canonicalize line breaks before JavaScript receives the input. Clipboard permission behavior depends on context. Large operations are synchronous. Physical mobile hardware, actual Safari, screen-reader speech and native spreadsheet imports were NOT TESTED.

## 16. Remaining unresolved issues

- PARTIAL — Obtain a dated authoritative codebook if available. Confirm FLC and secondary state labels. Keep ambiguous values visible for review meanwhile.
- PARTIAL — Ask FileSure whether 1850 should remain a hard lower bound, whether reserved serials exist and whether hyphenless LLPIN input should be accepted. No allocation rule was invented.
- PARTIAL — The FIU alternative works. Direct MCA, Gazette and Assam access remains limited. Keep the access notes with the references.
- FAIL — FileSure requires genuine, unedited AI conversation exports. Only ai-chats/README.md is present. No conversation has been synthesized, rewritten or added.
- FAIL — FileSure requires a video demonstration. The preview and screenshots do not satisfy that requirement. No demonstration video was supplied in the reviewed package.

## 17. Final deployment-readiness assessment

**CONDITIONALLY READY for deployment after approval.** The checker remains a browser-only format checker. Its historical lower limit is a documented product decision. Source coverage and platform caveats remain visible. No deployment is authorized by this report.

**NOT READY for FileSure submission.** Both the original, unedited AI exports and the demonstration video must accompany the submission. This report corrects the previous suggestion that exports were optional.

Targeted project edits cover src/core/cin.ts (message and comment only), src/components/Page.tsx, tests/audit.test.ts, README.md, docs/architecture.md, docs/research.md and docs/final-audit.md. No reference mappings, acceptance criteria, layout or application dependencies changed.
