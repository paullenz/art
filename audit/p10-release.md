# Package 10 · Release review · 30 December 2026

**Decision.** Retain the public edition. Close the corrective review and recommend resuming BIG29 within Western Europe, 1250–1600, subject to Paul’s clearance. No expansion during this review. This is an internal editorial judgement. No independent reviewer participated.

## Evidence

[Package 8](package8-1450-closure.md) recorded the 24 lessons, permitted alternatives and access constraints. [Package 9](p9-manual-1630.md) recorded 95 supported, three qualified and corrected, two unresolved. [Follow-up](p10-evidence.md) supports both outstanding propositions, using the Ghent printed account and the Folger photograph. The attributed Arezzo duration is defensible but the precise endpoint remains open. No site-wide accuracy estimate follows.

[Historical reconciliation](p10-exceptions.md) accounts for the 24 initial access failures. All three former 404s have a working replacement, retry or narrower source. The inscription on a particular British Museum impression and the Fontainebleau plan inference remain uncertified. Do not reuse mismatched lessons or the old controls as evidence of fresh coverage. Keep the original 500 and subsequent 100 excluded.

## Edition reconciliation

Using tools/audit_ar29.py fingerprint on both extracted GitHub archives, including index.html, its 79 scripts and **all** records JSON files, gave the following SHA-256 values.

| Edition | JSON files | Total inputs | Digest |
|---|---:|---:|---|
| 47f717a68ffa94acf1980ad844258e8e5b635d4b | 650 | 730 | f558f1c224b8ced643dbe037a71263adc4e66369d78abdc3e124239a78be8b04 |
| 299de6f73898fc091b4013981f7a0b0b5bf3d729 | 657 | 737 | 858c307b7465bcc023e0d34e8cd3452074591008ce4ac0a8e47f4c84bab433a0 |

The frozen digest matches the selection. Every old JSON file survives unchanged. Two chapter and five term files were added, the reader script reference changed and the common paths with changed bytes were index.html and syllabus.js. This is consistent with the three Package 9 repairs. Separately, all 121 current public files compared byte for byte with the candidate at https://paullenz.github.io/art/ including 41 active JSON files. No other archived JSON is implied by that public check.

## Verification

- Frozen selection, register, five controls and 100 passages passed. After a browser process crashed under concurrent load, I isolated the cases in fresh pages with a longer timeout and retained the same assertions. Rebuilt inventory gives 1,466 combined placements, 658 keys, 622 URLs and 612 HTTP targets before distinct seminar additions.
- Current local Chromium runs of test-course-map, test-portfolio, test-connected-routes and test-chapters passed at 320, 390 and 1280 px. Each width covered 169 journeys, 24 weeks, six portfolios, five project stages and 146 chapters. Tests included returns, synthetic notes, export and the separate timed final with lock and retention. The lesson destination test passed 901 links to 371 distinct destinations at both 320 and 1280 with equal headings.
- [Release index test](../tools/test-release-index.py) compares the same release with text preloaded and fetched on demand, including 13 search queries, retries, article and study data. Run with CHROMIUM set to the installed browser. The original test-study-index.py remains a historical comparison and still fails for “perspectvie” because a176 is absent from its source reconstruction. Antonio’s index includes “Linear perspective”. The new test requires that hit and does not certify parity with the older authoring files. Reconcile the source build before regenerating the whole index from scratch.
- Both BIG29 groups were included. Checked a174–176, both Rossellino connection views, and the eight work routes. All eight records retain external display, consistent with RIGHTS-AUDIT.md. No new reproductions, permission changes or blanket rights recertification.
- Reading count for 1250–1600 is 422,427 by the release test’s definition (266,376 artist, 68,696 topic, 4,592 shared, 79,988 guided, 2,775 portrait). The all-period inventory of 500 views is a different measure. No public prose changed in Package 10.

## Term 3

The 24 lessons and separate final are usable now. The bridge to the draft Year Two Terms 4 and 5 remains unwritten. Reserve a later teaching package for moving from the Week 24 thesis to an independently selected object, a primary source and a defended revision. Test continuity of notes and marking before describing the progression as complete. No weeks added.
