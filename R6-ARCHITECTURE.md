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

## R6g-01 · First migration · 28 December 2026

The release at [3e04b12](https://github.com/paullenz/art/commit/3e04b1256a0c25a66023be348979084e55dfc347) keeps the [editorial source](research/gallery-routes.js) and changes how a browser reads it. The [generated index](records/gallery-index.js) is 90,852 bytes before compression, down from 322,819. The text of 135 existing studies now lives in eight files of up to 18 studies apiece, 233,085 bytes altogether. Other guided studies, portrait studies and chapters are still eager. Never count the generated files alongside the editorial source.

A direct [panel bookmark](https://paullenz.github.io/art/#12_1) requests one group. Titles, prompts, comparisons and record links remain available while the reading loads. A text search that includes works fetches the remaining groups and reruns against the original complete text. This preserves substring and approximate matches at the cost of loading all eight groups on the first such search. A failed group has a retry button. A late response may populate memory but cannot replace another page. No browser storage keys were added.

### Maintenance and rollback

1. Edit the original study source. Run `node tools/build-study-index.cjs` at repository root. This regenerates the index and content-addressed files. Check the intended inventory before changing the count guard. Keep prior payloads available for cached pages.
2. Run `python tools/test-study-index.py` and `python tools/test-connected-routes.py` with Python Playwright and Chromium. Set CHROMIUM for a custom browser path. The first test substitutes the original script in a fresh context, then checks route order, content, markup, all work records, topics, connections and search text after loading the generated version. The second checks failed thumbnails, keyboard use, cross-links, notes, both exports and a disposable untimed answer at three widths. It uses no personal data.
3. For an in-browser inventory await `StudyText.all()` before reading paragraphs or extra search text. The count in the first test uses catalogue years 1250–1600 inclusive. Include chapter lines without control markers and paragraphs from guided and portrait studies. Strip numbered references and split on whitespace. Do not add interface text, captions, questions or route notes.
4. The first release put the data and index in one atomic main commit and checked every group on Pages. For subsequent changes publish new JSON files first and verify them on Pages, then switch the index with a fresh version parameter. Keep its script after study-text.js. Recheck the public bookmark, search and both exports.
5. For immediate fallback replace the generated gallery-index.js script reference with research/gallery-routes.js?v=66 (or the latest editorial version). Keep study-text.js. The reader handles ordinary paragraphs without a chunk key. This is the rollback path tested by the parity check. Reverting both app.js and index.html to 6fc4c90 is also possible after checking intervening edits. Never clear saved data.

### Public Pages measurements

Same Chromium protocol as R6a. [Repeat the measurement](tools/measure-reading.py) in fresh contexts. Times below are seconds. The last column runs from the first response byte of the HTML to the load event.

| Width | Requests including HTML | Transferred bytes | First contentful paint | Load event end | After first byte |
|---|---:|---:|---|---|---|
| 390 | 126 | 2,505,644 | 10.69 and 7.00 | 11.55 and 7.61 | 1.05 and 1.01 |
| 1280 | 128 | 3,405,770 | 7.84 and 7.33 | 8.39 and 7.80 | 0.95 and 0.73 |

Both widths transferred 66,693 fewer bytes than R6a. The 115 scripts accounted for 1,539,537 transferred and 3,844,159 decoded bytes. The request count rose by eight including the stylesheet. Both mobile load times were longer than their R6a counterparts. Most elapsed time occurred before the HTML request started. The R6a intervals after the first byte were 1.19 and 1.30 seconds on mobile, 1.30 and 1.71 on desktop. This sample cannot establish a speed gain for readers. On separate cold visits the Arnolfini reading was present by 7.44 seconds at 390 px and 8.50 at 1280 px, with one text group fetched.

An additional repeat with the reusable harness gave the same request and byte counts. Mobile load events were 8.51 and 6.15 seconds, desktop 7.70 and 6.24. The panel reading was visible by 7.75 and 6.71 seconds respectively. These results illustrate timing variability. The byte and request counts were stable.

### Remaining work

Keep R6g open. Identify the remaining 117 eager guided studies by source, including the initial Early Italy group. Check downstream corrections before deferring their prose. Separate the chapter search index from full readings without losing exact or approximate matches. Measure the cost of the first full search and investigate reducing the number of startup scripts while retaining the order of record corrections. Repeat the baseline and the route suite before closure. The evidence filters cover only nine reviewed connections. Extending that set needs individual evidence checks.

## R6g-02 and R6g-03 · Current publishing procedure · 28 December 2026

This section replaces the build and rollback procedure for the first 135 studies above. The original editorial files remain authoritative. The [source order](tools/reading-sources.json) includes a GUIDES slot. The [study compiler](tools/build-study-index.cjs) defines the ordered sources in that slot. The [reading compiler](tools/build-readings.py) runs the study compiler and builds the final site. The home document still provides the navigation, styles and noindex directives. Never edit the generated core, terms, chapters, guides, reader or study payloads by hand.

### What changed

- 11e4bdd added the other 117 studies after verifying the seven new groups of text and seven scripts on Pages. All 252 guided studies now load in fifteen groups. A work link fetches one group. The ten small portrait studies remain available directly.
- de5c574 moved 3,875 long paragraphs across all 141 early chapters into eighteen content-addressed groups. The compiler compares ordinary prose in the final edited chapters with source lines. It keeps short or transformed paragraphs and all editorial instructions in the startup scripts. The full heading order, citations, dates, objects, claims, gallery rights and route IDs remain available. A chapter request restores the original lines at their original positions before rendering. No later chapter was selected for migration.
- Search requests five word lists only when there are text terms. They cover 393 existing entries, including the guided works. Each posting uses a two-character base-36 position in the document table. Normalisation, title priority, date and region filters and spelling tolerance remain in app.js. Words are sorted and deduplicated within an entry. This works for the current independent search terms. Revisit the index before adding phrase search. The first search still has a network cost. Direct reading, search and full verification have separate loading paths.
- Failed requests have visible retries. Leaving a route detaches its target so late results cannot overwrite the new page. The study and chapter readers use in-memory caches. The browser's existing notes, assessments and exports keep the same IDs. To run any count or audit over the entire corpus, first await `StudyText.all()`. This now loads chapters too.

### Editing and release

1. Start from the latest main. Edit original scripts and records. Update tools/reading-sources.json for script additions or version changes. The compiler replaces the script block in index.html. To change the guided study inventory, also update the explicit study groups, counts and unmodified script order in the parity test.
2. Use Node, Python, Playwright and Chromium. Set CHROMIUM for a custom executable. Run `python tools/build-readings.py` from repository root and keep the printed JSON manifest locally. The build uses an isolated local browser. Its source page uses the original research scripts and generated study index, before any chapter deferral. It does not access personal notes or send data to an external service.
3. Run `python tools/test-study-index.py`, `python tools/test-connected-routes.py` and `python tools/test-scale-photos.py`. Also run the Node checks test-records.cjs, test-bruges.cjs and test-relative-scale.cjs under tools. The parity test compares a fresh unmodified editorial build with the new site, including thirteen sample searches, a misspelling, diacritics, full data after loading, rendered study markup and failed requests. Any source reordering that breaks a replacement must fail the build or parity check before publication.
4. Stage the new content-addressed files from the generated and paths arrays on main first, including any new guided study files. Retain older payloads for open and cached pages. Verify their public bytes. The intermediate guides scripts are used by the local compiler. Only files referenced in the final scripts list and its payloads are required on Pages. Then publish the source changes, tools, any newly versioned entry scripts and index.html together using expected-head updates. Verify public bookmarks, search, note reload, exports, assessments, noindex and phone and desktop widths.
5. Rollback for the latest comparison change is the previous index at de5c574. For a full reader rollback restore the entry point, app.js and records/study-text.js together from 11e4bdd, checking for concurrent changes. This returns to the tested 252-study build with eager chapters. Retain the original files, all content-addressed payloads and all three browser storage keys. No migration of personal data is needed.
