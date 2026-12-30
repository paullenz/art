# From the lesson to the evidence · 30 December 2026

Internal review of [719782c](https://github.com/paullenz/art/tree/719782ce95eb5ddd950339d284eae5491cd236d5), following the [corrected numbering](course-reconciliation.md). The base was 98edbaa. The public release changed instruction and kept the inventory identical. See [edition and controls](reading-evidence-30.json). The scholarly questions and access decisions remain separate.

## What changed for the reader

- [3 · Rimini](https://paullenz.github.io/art/#course/3). Coletti’s scan preserves an important distinction. He reports a fragment of the Virgin’s mantle on the right. The pose he proposes depends on comparison. Withdraw the earlier attribution of a surviving halo to him.
- [9 · Champmol](https://paullenz.github.io/art/#course/9). Compare Nash’s range of carved heights with block dimensions. A visitor in a photograph supplies no secure scale.
- [11 · Jury](https://paullenz.github.io/art/#course/11). Test an editorial judgement against two speakers’ observations, with times for each. The guild report can disagree.
- [15 · Grief](https://paullenz.github.io/art/#course/15). The underdrawing makes a sharper question possible. At what point does Mary’s painted hand depart from the parallel with Christ’s?
- [17 · Furnishing](https://paullenz.github.io/art/#course/17). Koeppe’s account of the chest is reachable again. An inventory and the story on a relief answer different questions.
- [22 · Design](https://paullenz.github.io/art/#course/22). The thesis credits Pelliccioli at Morassi’s request in 1939. Retain the visual alignment exercise. Neither the thesis nor a seam authenticates the particular Commons scan.

The six changed instructional spans contain about 280 words against 71 before, a net 209 counting alphanumeric words with internal apostrophes or hyphens and splitting numbers at punctuation. This excludes unchanged surrounding words. There was no cut to chapter analysis or change to the reading count.

## What the checks cover

| Record | Units | How to use it |
|---|---:|---|
| [Lesson follow-ups](lesson-followup.jsonl) | 16 narrower uses, 15 original destinations, 12 weeks | Recheck of the narrower rows in the original exceptions. Preserve those older results as history. |
| [Assigned chapters](assigned-passages-30.jsonl) | 97 assignments, 50 chapters, 164 reference uses, 74 targets | One worked passage and application per weekly chapter. A repeated chapter can do different work. The references combine context and supporting evidence. An alternative is named separately. |
| [Weekly seminars](weekly-seminars-30.jsonl) | 44 weekly placements, 36 targets, 16 weeks | Position is the order of the weekly links in the frozen inventory. A reader can locate the task, source, finding and limit without relying on an old week number. |
| [Reuse test](../tools/check-seminar-reuse.py) | 47 additional placements | Each matched the weekly label, URL including fragment and surrounding teaching text after whitespace normalisation. No extra reading credited. |

Do not sum the rows. The opening assignment is required. The chosen evidence illustrates how to answer it. Other arguments are possible. Even where two roles overlap, the application here is one worked response. The classroom comparison can need further passages. This is not full verification of 1,444 placements. The 47 other links include material offered outside the week that explicitly assigns the seminar. Their presence does not create another requirement.

The following commands take no learner input and make no third-party requests. Use the present audit files with the public scripts of 719782c and CHROMIUM pointing at the browser executable. First run the course map test described in [the reconciliation](course-reconciliation.md).

```sh
python tools/check-assigned-passages.py
python tools/check-seminar-reuse.py
```

The first check rejects altered map order, assignment week, exception pair and original URL in four negative trials. Both checks call register(). Neither tool can judge a translation or replace close reading.

## What a reader can reach

The original 16 narrower uses had 15 destinations. Retesting returned one full record for Week 17. The other fourteen original destinations affected 15 uses in 11 weeks. Nine gave 403, two timed out, two failed at protocol level and one showed an empty page. An indexed passage can answer a question without making the assigned URL usable. The separate optional film remains at landing-page status. The other sixteen alternative cases in [the original log](lesson-exceptions.jsonl) keep their earlier dispositions.

**The two new passage lists.** Of 164 chapter reference uses and 44 weekly seminar placements, 67 initially had access flags at 23 distinct destinations. Four destinations were already in the narrower retest above. The [targeted recheck](targeted-access-30.jsonl) covers the other 19. Each uses entry gives week, route and either source key or weekly seminar position. A fresh anonymous Chromium context for each document used the managed proxy with certificate errors ignored and loaded document requests only. No account or subscription. Ten returned substantial text. A second visit located specific wording on all ten, covering 41 placements. These include the nine Met destinations and the De Bruyn review. Eight returned 403 and one returned an empty body. A normal TLS check on that last URL returned 212 bytes of HTML in place of the catalogue. The earlier access fields have deliberately been retained.

**Still flagged in these two lists** are 26 placements, 13 destinations and 14 weeks. These overlap the lesson exceptions. Do not add the two totals or call every flag a failed assignment.

| Where | Uses | What is still difficult |
|---|---:|---|
| 1 | 2 | One Odoni destination in the chapter and seminar. Institutional description can be read through the index. |
| 2–7, 10, 19 | 8 | The Sienese catalogue PDF for the Biccherna inscription. The Met object entry is now accessible. Compare its inscription with Zeri and Gardner’s additional discussion before relying on the short entry alone. |
| 11–12 | 9 | Chicago casting, the two Opera door records, Italian catalogue 0900287017, Opera reverse and Smarthistory transcript. Separate the actual movement of the angels from the editorial summary. The weight field in the Italian entry gives an anomalous length unit. Do not convert it into a weight. |
| 19, 20, 24 | 5 | The High Renaissance overview occurs three times. The portrait and Sack entries occur once each. Check the existing route against the [Pontifical Villas](https://www.villepontificie.va/en/hystory/tapestries) account for the display date. This is a specific substitute for chronology only. |
| 23–24 | 2 | Smarthistory’s Veronese transcript and the Opera’s Baptistery history. Kaplan is an alternative for the former. Nagel and Wood address reception rather than establishing the date of consecration. |

**Additional working route for Week 19.** [Royal Collection Trust via Google Arts & Culture](https://artsandculture.google.com/asset/r-sketches-for-the-last-supper-and-other-studies-leonardo-da-vinci/aQGZtz-e5QIV6Q?hl=en) gives the same sheet, Windsor RCIN 912542, paragraphs beginning Leonardo’s challenge and To the right. The upper left puts Judas on the near side. He rises for the bread in the study at right. This retains the two different captions. No inference about sequence. In fresh browser contexts the title, lender and both passages were present at 390 and 1280 px, HTTP 200. This is access to the lender’s text through another host. It does not establish permission to copy an image. The alternate link is recorded here pending the next staged lesson build. No untested change to the active lesson.

## Remaining decisions

1. Start with Week 19, route course/19, pair 22_100 and 25_3. Test the alternate with the two-caption task, then integrate through a versioned release if it preserves the visual exercise. Follow the extra requirements beyond the initial page, including the research seminar and any required downloads. Keep the distinction between the locations of the sketches and their chronology.
2. Continue with the Sienese inscription group from Week 2, then the jury group at 11–12 and the papal chronology group at 19–20 and 24. Mark the indispensable premise in each prompt and the actual alternative a student can reach. Track direct use separately from a supplied summary. Keep the Week 4 moving view, Week 12 full Schlegel article, Week 15 original technical link, Week 22 original report and scan provenance, and Week 24 conservation report limitations explicit. At 15 also compare the Bruges entry on f. 72v against the two Memling transcriptions if a scan is available. No amended archival attribution on that basis.
3. Reconcile the 24 lesson arguments with required linked studies, assessments and any remaining off-page steps. The map tests exercise navigation and notes, not sufficiency of evidence. Leave Package 8 open until each required use has a tested route or an approved limitation. No fresh sample selection yet.
