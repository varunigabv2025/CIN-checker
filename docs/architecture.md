# How to explain the engine

React owns text and the display. The engine has no DOM, clock, storage or network access. Pass the same text and calendar year and you get the same results.

1. Split on CRLF, LF or CR. Keep the line number before skipping empty lines. Normalize only ASCII spaces/tabs at the edges and lowercase ASCII letters. Reject non-ASCII before interpreting segments. Unicode case folding can turn a different character into a valid letter.
2. Route by shape. A 21-character candidate gets CIN diagnostics even with a bad listing marker. Short hyphenated or letter-prefix candidates usually get LLP diagnostics. A guess only selects a validator. Use an explicit validator if the intended type is known.
3. Check length first to avoid shifted errors. For a full CIN, slice six fields and collect every independent error. Decode only accepted input. An unrecognized code is a separate review issue. Never use formatValid alone to imply registration.
4. A Map holds the first line per normalized string, including invalid strings. Keep later rows and point back to that line. Expected linear time in input size and memory for rows and distinct keys. Processing is synchronous. A worker can later run the same function for very large pastes.

Modify mappings in src/data after recording evidence. Keep tests with independent examples. The temporary browser harness exercises the production bundle without deciding the visual design.
