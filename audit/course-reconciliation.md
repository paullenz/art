# What students can check, Weeks 1–24

30 December 2026 · AR29 Package 8 · Internal review

## Corrected route history

Use [the current map](course-map.jsonl) and [the reconciliation by chapter](reading-lists.md). The separate reports called weeks-13 through weeks-22 applied a two-week offset. They discuss, in order, the jury, Florence, the northern workshop, the mirror, grief, the Portinari journey, antiquity, Botticelli, Leonardo and Rome. Those are lessons 11–20. The old reports remain as records of the passages examined. Withdraw their assertions about which route loaded or which week was released. Do not treat the duplicate jury and Florence reports as coverage of two further weeks. The earlier [17–24 reading trial](weeks-17-24.md) has the right sequence. In particular [Week 23](https://paullenz.github.io/art/#course/23) concerns the tribunal and [Week 24](https://paullenz.github.io/art/#course/24) concerns periodisation.

At 8a67573 a clean Chromium traversal reached Week 21 and then encountered a missing source in Week 22. The four keys belonged to a different collection of source records. The active library already supplied xray. The correction restores Leonardo’s Gospel readings to 19, Vatican references to 20, Bosch to 21 and the radiograph and Titian technical study to 22. A missing entry in the optional panel can no longer abort rendering. A reference disappearing from a panel still fails the map test.

A separate loss affected the audit itself. The Week 1 report and its successors lacked the historical register. Commit 6bdcabc restored the earlier record from 30d08c8 alongside the overnight work. The register check recognises all 500 original entries with the original digest and 100 withdrawn entries. None of these counts towards a fresh sample.

## Evidence and access

[53 lesson uses](lesson-passages.jsonl) give the task, route, URL with fragment, source, locator, observed evidence and limit. They reach 50 distinct destinations. All returned material and the cited passages were inspected. Each “If a reading is unavailable” panel now links directly to its alternatives. The alternatives in Weeks 3 and 19 give a named English rendering of the prayer and a specified edition of the two Gospels. The prayer’s translator is uncredited. Matthew 26 and John 13 now open at the relevant verses.

[33 exception uses](lesson-exceptions.jsonl) cover 32 destinations across 17 lessons. This register records direct access problems or a media limit, even where an indexed passage was readable. It counts a destination once in each affected week. The Champmol film occurs in two weeks.

| Disposition | Uses | Destinations | Weeks | What it means |
|---|---:|---:|---:|---|
| Alternative | 16 | 16 | 12 | An alternative supports the specified question. |
| Narrower | 16 | 15 | 12 | The available evidence supports a more limited exercise. The original use remains open. |
| Optional film | 1 | 1 | 1 | Landing page only. The alternative two-text essay carries full credit. |

The rows overlap by week. The narrower cases concern Weeks 1, 3, 4, 9, 11, 12, 15, 17, 19, 22, 23 and 24. A successful request for the Khan Academy transcript returned a browser challenge. Save Venice returned a script shell. For the indexed sources, a comparison of the exact required passage with the lesson can support an editorial judgement while a student’s direct access remains uncertain.

### Five changes to instructions

- Week 3 identifies the prayer at the opening of Roch Niemier’s essay before asking for a list of petitions.
- Week 4 lets the student locate the angel in a wider view before testing what the crop obscures. A still photograph cannot reproduce a walk.
- Week 11 preserves the question about emotional complexity. The additional exercise asks how much freedom of action a student can infer from a gap between two hands. It does not ascribe the hypothetical juror’s argument to either museum speaker.
- Week 19 separates the two Windsor captions from the Venice comparison. Both the main lesson and the short exercise now give a usable alternative. A different view of a face cannot establish the order of the sketches.

- Week 23 brings Kaplan’s translation of the hearing forward from the chapter references. Comparing the cancelled clause with the surviving order is now possible without the blocked transcript. See [the two versions](reading-lists.md) for the passage and its limits.

## Verification and next action

Run the commands in [the audit method](../AUDIT-METHOD.md) on the recorded edition. Check all internal destinations with the additional browser test and verify the lesson evidence with the same generated inventory.

```sh
python tools/test-lesson-destinations.py
python tools/check-reading-evidence.py /tmp/reading-inventory-new.jsonl
```

The destination check includes 885 link occurrences leading to 363 distinct internal routes per width. The optional visits, research seminars, comparisons, final and unseen paper are included. It checks that a heading loads without a route mismatch, page error or horizontal overflow. Opening a destination is not an assessment of every exercise on it. The portfolio suite used synthetic text and covered all six assessments, five project stages, export, the simulated 90-minute lock and 26 image checks. No real notes or submissions were used.

The [deployed edition](https://github.com/paullenz/art/tree/1581a32d35406f63a4cc36f2a485404344dff16a) matched all six changed public files byte for byte. Clean live Chromium contexts rendered all 24 lessons at 390 and 1280 pixels, with working alternative panels, the five revised prompts and no observed failed requests, script errors or horizontal overflow in that traversal. The browser used the managed network proxy with certificate errors ignored for the isolated public-origin test. A separate curl comparison retained normal certificate checks. These tests cover the site itself, not the third-party sites in the access table.

Continue with the narrower uses, beginning with the evidential limits of the technical reports in Weeks 15, 22 and 24. Reconcile each remaining assigned passage with its precise locator, prioritising uninspected passages needed by a task. Retain direct restrictions even when the web index provides text. The catalogue of external requests is not a count of unavailable required readings. Keep Package 8 open until every required use has a tested route or an explicitly approved limitation. The new Package 9 sample has zero rows. Package 10 and expansion remain deferred.

## Retrieval on 30 December

The [request log](reading-access.jsonl) groups HTTP requests by destination without the fragment. The inventory retains each original URL and the [passage list](lesson-passages.jsonl) records the inspected alternatives. The edition and fingerprint are in [reading-edition.json](reading-edition.json). Requests were anonymous. No subscription or account was used. The screen did not classify private coursework, media credits, licences or every external link on further internal pages as readings.

| First appearance of a destination | Unique targets | Ordinary response or PDF | Flagged for review |
|---|---:|---:|---:|
| Both chapter lists combined | 601 | 421 | 180 |
| Additional seminar links | 16 | 15 | 1 |
| Additional lesson destinations | 61 | 47 | 14 |
| Total | 678 | 483 | 195 |

Of the 195 flags, 126 were HTTP 403, 46 were 429, seven were 503, two were 203, one was 406 and one was 202. Another ten successful responses presented challenges, one supplied a script shell and one led to a film landing page. All three redirects are preserved. Substantial responses can still contain the wrong text, a login or a summary. A flag tells us where to look first. It cannot tell us whether every learner will encounter the same restriction.

The 180 flagged bibliography destinations account for 428 placements across 24 weeks. Some chapters are assigned for their openings only. Repetition across lessons and a full chapter bibliography both increase this count. The largest concentrations across the complete screen were Smarthistory (59), the Met collection and essays (44), the Florence cathedral site (23) and the Met publication server (9). Test individual passages against an accessible alternative or indexed record before changing a teaching claim. There was no HTTP 404 or 410 among the 678 destinations.

For the next review, start with the [specific uses](lesson-exceptions.jsonl). Preserve the distinction between being able to teach the central question, being able to check a particular statement and being able to repeat every action in an exercise.
