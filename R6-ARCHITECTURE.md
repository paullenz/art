# R6a · How the current edition fits together

Measured 28 December 2026 on the public [home page](https://paullenz.github.io/art/) after 8bbe96c. R5 inventory and closure at 3b859aa. The migration boundary is the existing 1250–1600 teaching material. The home document necessarily loads scripts for the whole site.

## Baseline before migration

Fresh Chromium contexts, no scrolling, default network through the test environment, 844 px height, mobile emulation with touch at 390 px and desktop at 1280. Two visits at each size in alternating order. Read Navigation Timing, Paint Timing and Resource Timing at load plus 2.5 seconds. Transfer bytes include the HTML response and the browser’s header estimate. A fresh context does not clear intermediate network caches.

| Width | Requests incl. HTML | Transfer bytes | First contentful paint, seconds | Load event end, seconds |
|---|---:|---:|---|---|
| 390 | 118 | 2,572,337 | 9.27 and 4.74 | 9.71 and 5.63 |
| 1280 | 120 | 3,472,463 | 8.11 and 7.44 | 8.86 and 7.99 |

All four visits completed without failed requests or script errors. The first paint may show the site header before the content is usable. These are individual lab observations, not population estimates. Repeat the same runs after migration and measure when the requested entry actually appears.

- Both layouts requested 108 scripts, 1,607,523 bytes transferred and 4,036,401 bytes decoded. Gallery routes alone account for 322,819 decoded bytes. Even a reader opening a single biography currently receives the whole set of study scripts.
- Five image requests on the phone transferred 817,674 bytes. Seven on desktop transferred 1,717,800. That difference explains the entire 900,126 byte gap. Keep lazy loading and intrinsic sizes. Evaluate smaller sources independently of script splitting.

## What to preserve

| Domain | Current authority and consumers | Migration rule |
|---|---|---|
| Identity | data.js begins A, W, T. Research scripts add to and mutate them. app.js snapshots works, topics and all, then resolves a hash through entry. | Keep artist a12, view 12_1, detail 12_10, topic t14 and shared essay study-a6 as permanent public IDs. Preserve the numeric artist index used by W.a. A catalogue view may depict part of an object. |
| Facts | W supplies the search title, representative year, media and credit. research/objects.js and term files establish objectFiles. Gallery routes replace references and sometimes fields. research/object-repairs.js makes late corrections. | Convert the final resolved facts. Store a date for sorting separately from its display, range and evidence. Pixel dimensions belong to an image. Measurements belong to a stated physical component. |
| Reading | library.js and research scripts build library.chapters, sources, people and ties. citation-consolidation.js merges selected aliases. app.js renders line markers and creates additional name links. | Keep ordered lines, section anchors, prose, source fragments and explicit links. Never infer an apprenticeship from a matched name. |
| Studies | guidedWorks, portraitStudies and studyRoutes supply paragraphs, pair and route position. The guided group points back to its own entries. | Store IDs for pairs and route order. Do not serialise the circular group. Keep source ordering for numbered citations. |
| Teaching | syllabus.js, foundations.js, course.js and research/visits.js join weeks, cases, revisions, readings, visit stops, assessments and saved replies. | Keep paired views in order. Preserve hash forms #course/14, #course/final, #visits/london/12_1, #compare/12_1/12_10 and #commons/a12. Test return state separately from direct entry. |
| Rights | rights/gallery.tsv, rights/archive-1.tsv through archive-5.tsv and RIGHTS-AUDIT.md document decisions. app.js, commons.js and course exercises enforce them. Archive JSON loads on demand. | Retain original source, credit, licence, changes and allowed use per image. Match archive index keys to file and evidence before reordering. Never promote a source link by copying a URL. |

The runtime has 481 distinct in-scope IDs. There are 141 chapters and 340 views, including 334 distinct local media paths. Each view resolves back through its artist. Counting the 102 artists’ keys instead gives 341. Van Orley links to two later reproductions (129_1 and 129_2), and 70_2 belongs to an artist with a later representative date. Keep those links intact and use catalogue year independently for each entity. No later material is being migrated here.

Chapter and object references together contain 2,369 placements of 1,508 distinct URLs, counting fragments. A repeated URL may support different claims. Keep evidence at claim level. The 172 existing ties touching the selection have resolving participant IDs, but the text still needs classification before publication as structured influence or contact. The source-only covers for a27, a34 and t28 require a text alternative. The recognition exercise excludes source-only views.

## One panel, two views and several uses

NG186 appears in data.js, research/term-two.js, research/gallery-routes.js and research/visits.js. The two catalogue views share artist, date and object identity. They have different photographs, credits, crops, questions, ordered readings and comparisons. The full panel pairs with 12_3 in its guide. The detail pairs with 48_1. Week 13 pairs the full view with 12_2, Week 14 pairs it with its detail. Weeks 9, 13 and 14 assign a12. The London stop links weeks 1, 9, 13 and 14. None of these teaching links implies a historical relationship.

## Saved data and rollback

- localStorage.looking1 holds notes and the flags Favourite, Studied and Seen in person by public ID. The full panel and its detail need independent notes.
- history-of-looking.course.v1 holds week and assessment state including last position, answers to individual claims, completion and later week keys. history-of-looking.visits.v1 holds stop and study fields used by both exports. Keep all three keys, names, value types and origin. Never send their values to the site build.
- Begin with an offline schema and invalid fixtures. For the pilot project one object into the existing structures before app.js takes its snapshots. Compare old and new output and mutate one fact in a test copy. Keep legacy values until parity is proved. Roll back by removing the pilot script from the versioned index, leaving browser data untouched.
- Introduce optional comparison, idea and relationship views separately. Defer splitting scripts until R6g. Then ship a versioned index plus immutable chapter payloads and an explicit retry for failed requests. Test a direct hash, Back, rapid route changes, lazy image errors, keyboard focus, noindex, both note exports and untouched assessment state. Publish payloads before the index. Revert the index first if any check fails.
