# How to check a claim in The History of Looking

29 December 2026 · Western Europe 1250–1600 · Internal review

**Decision.** Reopen AR29 Packages 8 and 9. Withdraw Package 10’s clearance for further expansion. Preserve the published biographies and technical results. The original 001–500 remain the historical baseline. The subsequent 100 entries are an exclusion list and a record of work attempted. They cannot support a fresh-sample conclusion. No accuracy rate follows from either sample.

## What went wrong

The [frozen diagnostic edition](https://github.com/paullenz/art/tree/c473ea558b7463c2bf4b394be90db9dd5270973b) precedes Antonio Rossellino. Its five [control excerpts](audit/ar29.json) test the page reader. They contribute zero to the new sample. Examples below concern errors in the audit unless specified.

- B502 reversed the subject. Read [Fra Filippo Lippi](https://paullenz.github.io/art/#a45) through the preceding sentences. “Her” refers to Lucrezia Buti. [Treccani, Dizionario Biografico, Lippi](https://www.treccani.it/enciclopedia/filippo-lippi_%28Dizionario-Biografico%29/), paragraph beginning “Alla fine del 1458 Lucrezia tornò”, reports her return late in 1458 and her vows in December 1459. Withdraw the statement about Filippo renewing his vows. The chapter already attributes the events correctly. This is a secondary account.
- B505, B509 and B518 point to [Masolino](https://paullenz.github.io/art/#a52) for Bellini. Revisit [Bellini](https://paullenz.github.io/art/#a18) separately. H504, H512 and H520 give [A betrayal at supper](https://paullenz.github.io/art/#t21) for Bosch. H505, H510 and H519 point to [The Sack of Rome](https://paullenz.github.io/art/#t24) for Iberian workshops. H508 and H517 lead to [The printed image](https://paullenz.github.io/art/#t16) for burial and Trinity. Reconcile all twenty H entries against the actual passages. Titles are warning signs, never sufficient evidence alone.
- W505 credits [Week 24](https://paullenz.github.io/art/#course/24) with a distinction made in linked material. A link to a source or another lesson does not establish what an exercise asks.
- O504 repeats 078 on the Arnolfini date. C502 repeats 018 on Andrea’s training. Moving a fact between a biography, picture and relationship leaves its identity unchanged.
- Retest the [Holy Trinity](https://paullenz.github.io/art/#10_7) object text separately. Check the 1952 location against the church’s account and distinguish original position, interim display and reunion. A successful text match does not adjudicate that question.

## 8 · Can a reader reconstruct the argument?

1. Start on the latest released commit. Pin its SHA, record the edition fingerprint and regenerate the inventory. Use the diagnostic run below as a check on units. A bibliography placement is one reference in one assigned chapter in one week. Preserve each source key, original URL and fragment. Strip fragments only to group network requests.
2. For all 24 weeks follow the assigned chapters, both objects, seminar, exercise and any further study or assessment required to answer the question. The inventory covers the first three page types and their rendered external links. Inspect further internal steps, downloads, unlinked readings and optional branches manually. Classify links as required, supporting, optional or incidental. Some links recur in both bibliography and rendered page. Never add those lists for a coverage total.
3. Keep a dated record per required use with week, route, task, cited wording, key or URL, author or institution, title, edition, translator where applicable, accession, precise page/section/paragraph, destination after redirects, access result and inspected passage. Separate missing metadata, failed locator, host restriction, paywall, temporary failure and confirmed wrong destination. Check a 200 response for a soft error or unrelated page. Retry or find an authoritative alternative before calling a URL dead.
4. In a clean session without subscriptions, reconstruct each week’s central argument. Write the answer the sources allow, identify the decisive passage and what a student cannot infer. Compare substitutes with the original. Where an alternative changes the question, record the narrower outcome and revise the requirement or leave a named blocker. Retain the source and new test for every repair. Report unresolved uses, distinct destinations and affected weeks separately.

**30 December 2026 correction.** The previous inventory covered the Reading seminar list only. Also extract the three Set reading links from each rendered lesson. Count a chapter assigned by both lists once per week, preserving both roles in [the course map](audit/course-map.jsonl). In the inventory, bibliography retains its original definition and set-only identifies the additional placements. The combined list covers 97 weekly chapter assignments, 50 distinct chapters, 1,444 reference placements, 647 keys, 611 URLs and 601 targets on [the repaired edition](audit/reading-edition.json). The rendered seminar links add 16 more targets. These are inventory counts. An assignment to read an opening section does not require every reference from later in the chapter.

To repeat the checks from the current repository with a clean checkout of 1581a32 in ../edition and CHROMIUM set, run

```sh
python tools/audit_ar29.py --edition ../edition --ledger audit/reading-edition.json --inventory /tmp/reading-inventory-new.jsonl
python tools/test-ar29-audit.py --edition ../edition --ledger audit/reading-edition.json
python tools/test-course-map.py
```

The last command checks the current working tree. Keep the approved map separate from the code under test. Check the human meaning of every changed assignment before deliberately updating the map. The new edition carries the five controls and zero sample verdicts. The 600 historical entries remain exclusions.

The diagnostic inventory reproduced 1,025 chapter placements, 623 keys, 591 URLs and 582 fragment-free targets. Seminar links supplied 18 further targets. The old 162 request errors describe one retrieval attempt. Neither the inventory nor a successful request proves reading access. Start with Week 14’s inventory note, then the other seminars and the remaining required uses. Close only when all required tasks have a tested route or an explicitly approved limitation.

## 9 · How to select and test fresh claims

**Freeze before checking sources.** After 8, create a separate dated ledger and selection in audit/. Preserve the diagnostic files. Record the full commit, fingerprint, eligible routes, exclusions, sample design and selection commit. Generate a list of atomic assertions from actual passages. Keep interpretation and inference explicitly attributed. Split dates, names, causal claims and claims about uncertainty. For coursework test the precise instruction against the advertised evidence. Avoid generic assertions about tone or a page’s existence.

- Use B for biography chapter prose, O for a specific work, C for a reviewed relationship, H for a historical essay and W for a specific week. Draw 12 general (G) and eight risk-selected (T) per category. For G sort the eligible assertions by SHA-256 of UTF-8 edition + newline + route + newline + passage + newline + claim. Take one per route before repeats. Preserve the ranked frame. For T record the risk before retrieval, covering understudied makers, smaller regions, translated documents, disputed attribution and workshop inference. Publish distribution and gaps. This mixed sample cannot estimate site-wide accuracy.
- Resolve pronouns from context. Identify the actual person, object, action, date and degree of certainty. Use consistent identifiers and canonical predicates. Read across all 500 original entries, the 100 withdrawn candidates, controls, previous repairs and the new selection. A different wording, language, source or route never creates a new fact. Record rejected matches and reasons. Keep old corrections and new issues in separate registers.
- Commit the full selection before recording outcomes. Preserve every selected case, including inaccessible evidence. Log any later disqualification and replacement with a new ID, reason, prior selection commit and the next eligible candidate. Keep all earlier versions. Never replace a case simply because the evidence is difficult.
- For each row inspect the frozen page and the cited passage in context. Record what the document says, what the author infers, competing readings and what remains unknown. Distinguish contemporary evidence, later testimony, catalogue attribution and visual observation. Give a short paraphrase with an exact locator. State whether the wording and strength of the claim follow. An access failure alone supplies no verdict on truth.
- In a second pass reread both passages without the initial verdict. Record reviewer, date, agreement or dissent and resolution. Disclose when both passes use the same assistant. Only external review warrants a claim of independence. For defects record original and corrected wording, supporting source, repair commit, adjacent pages checked and live retest. Preserve the original verdict. Report distinct selected, examined, supported, qualified, contradicted and unverifiable cases separately by band and category. Publish all unresolved cases.

### Reproducible checks

With Python 3.11+, Playwright and Chromium available, run from the current checkout. Use a separate clean worktree or GitHub archive of the named edition. Set CHROMIUM if using a custom executable.

```sh
git worktree add --detach ../ar29-control c473ea558b7463c2bf4b394be90db9dd5270973b
python tools/audit_ar29.py --edition ../ar29-control --inventory /tmp/ar29-sources.jsonl
python tools/test-ar29-audit.py --edition ../ar29-control
```

The inventory path must be new. Browser requests stay local. For a new edition compute the fingerprint from its extracted files with the following command, substituting the actual directory.

```sh
PYTHONPATH=tools python -c "from audit_ar29 import fingerprint, Path; print(fingerprint(Path('../edition')))"
```

Use the [diagnostic ledger](audit/ar29.json) structure. Supply the new paths with --ledger and --selection. Selection JSON has edition and rows. Each row has id (e.g. B-001), band, route (without #), title (exact heading), passage (verbatim contiguous excerpt), claim, subject, predicate and value. Add edge for C. Keep selection reasons and exclusions in a companion record. Every sample row copies that selection and adds the following fields.

| Fields | Evidence required |
|---|---|
| source, url, locator, evidence | Bibliographic identity, exact link, passage location and a précis of what was actually seen or unavailable |
| access, checked | full, partial, restricted or unavailable and ISO date. Full means the entire relevant passage and necessary context were inspected. Log HTTP separately. |
| verdict, rationale, follow_up | supported, qualified, contradicted or unverifiable. Give reasons and a next action for every exception. Use unverifiable if the relevant passage remains inaccessible. |
| compared, overlap | Array of earlier IDs examined and explanation of semantic differences. Include same-route and lexical candidates from the checker, then add cross-page matches by hand. |
| reviewed_by | Reviewer identity and reference to the second reading and resolution |

The checker compares the original register digest, page content fingerprint, exact headings, passages, relationship IDs, selection, fields, IDs, repeated facts, known collisions and sampling balance. Run with --complete to require all 100 rows. A green run establishes structural consistency only. It cannot determine whether a source supports a proposition, identify every paraphrase or prove chronology of selection. Inspect the Git history and supporting records before signing off.

## 10 · Decision

Repeat the route, assessment, return navigation, rights, search, saved work, export, indexing and deployment checks on the release candidate. Include the two published BIG29 packages in the regression scope. Report remaining uncertainties and the Term 3 bridge separately. Require recorded 8 and 9 outcomes, a reconciled exception list and an explicit editorial decision in both plans before any new expansion. Keep technical passes separate from academic clearance.

## Historical access exceptions

The three batches had 3, 15 and 6 initial non-200 results respectively. These are 24 row outcomes, including three 404s with later notes. They do not establish 24 broken links or 24 distinct sources. Reconcile each with a dated locator and result. All 76 initial 200 rows still need evidence review if reused as controls.

| ID | Recorded page | Initial HTTP | Historical label | Next check |
|---|---|---|---|---|
| B504 | a11 | 429 | Met Fra Angelico essay | Recheck with exact locator |
| O505 | a21 | 403 | Prado collection text | Recheck with exact locator |
| W502 | Week 11 | 403 | Opera del Duomo | Recheck with exact locator |
| B508 | a11 | 429 | Met Fra Angelico | Recheck with exact locator |
| O508 | a11 | 503 | Museo San Marco | Recheck with exact locator |
| O509 | a52 | 404 | National Gallery Loredan | Verify the retry or replacement recorded at checkpoint two |
| O511 | a65 | 429 | Met Saint Maurice | Recheck with exact locator |
| O513 | a43 | 403 | British Museum Dürer | Recheck with exact locator |
| O514 | a20 | 404 | Uffizi Portinari | Verify the retry or replacement recorded at checkpoint two |
| C510 | a44/a140 | 404 | National Gallery Holbein the Elder | Verify the retry or replacement recorded at checkpoint two |
| C512 | a12/a48 | 429 | National Gallery Petrus Christus | Recheck with exact locator |
| H507 | t59 | 429 | Met printed image essay | Recheck with exact locator |
| H511 | t25 | 503 | Château de Fontainebleau | Recheck with exact locator |
| H512 | t21 | 403 | Prado Garden of Earthly Delights | Recheck with exact locator |
| W507 | Week 2 | 403 | Opera del Duomo dome | Recheck with exact locator |
| W509 | Week 4 | 429 | Met Mérode Triptych | Recheck with exact locator |
| W510 | Week 5 | 503 | Chantilly Très Riches Heures | Recheck with exact locator |
| W513 | Week 8 | 503 | UVM plague exhibit | Recheck with exact locator |
| B517 | a11 | 429 | Met Fra Angelico | Recheck with exact locator |
| O517 | a11 | 503 | Museo San Marco | Recheck with exact locator |
| O519 | a65 | 429 | Met Saint Maurice | Recheck with exact locator |
| O520 | a43 | 403 | British Museum Dürer | Recheck with exact locator |
| H516 | t59 | 429 | Met woodcut essay | Recheck with exact locator |
| H520 | t21 | 403 | Prado Garden | Recheck with exact locator |


## Package 8 closure record · 30 December 2026

The complete 24-week review is [recorded here](audit/package8-1450-closure.md). Closure means every required lesson task has a tested route or an explicit approved limitation. It does not mean every linked host was directly accessible. The fresh Package 9 selection must be generated from the frozen eligible register and exclude all historical sample rows.
