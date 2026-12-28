# Shared catalogue records · version 1

The contract is executable in [schema-v1.js](schema-v1.js). Run `node tools/test-records.cjs` from the repository root. The test file contains synthetic examples only. Use `LookingRecords.inspect(data)` in the browser. Reject a projection with any errors. The returned index is a Map keyed by stable ID. The review array lists scholarly questions to display or check, including inferences, contested claims and gaps. Its presence does not authorise an attribution or image.

A dataset has integer version 1 and six arrays. IDs are globally unique within a dataset. Keep existing artist and view keys and assign stable namespaced IDs to other rows. Never derive an ID from a translated title, a row offset or a changeable date. Combine datasets by resolving each shared ID to one row before validation. Never rewrite stored browser keys.

| Array | Fields and relationships |
|---|---|
| entities | id, type, label. Types comprise work, artist, person, place, institution, movement, idea, technique and event. A work also names its institution, accession or stable repository key and ordered claims. |
| claims | id, subject, aspect, statement, status and sources. Record separate assessments for date, attribution, sitter and patron. An unknown or inapplicable role needs an explanation. Use valueId for a linked entity. Optional review marks an item for further checking. |
| sources | id, label, url. Keep meaningful page fragments. Use one source ID for a repeated URL. |
| views | Legacy id, work, kind (whole, detail or state), ordered sources and rights. The image decision records use, credit and evidence URL. Local files also need path, licence and changes. Withheld records may have no local path. |
| relationships | id, from, to, kind, statement, status and sources. Use documented-contact only with documented evidence. Distinguish possible-access, influence, visual-analogy and teaching-comparison. Other supported kinds include made-by, held-by, uses, depicts and part-of. |
| teaching | id, label, route, views and claims. Existing lessons and visits retain their own assignments and note fields. These rows point into them. |

Each assessment or relationship has one status among documented, observed, inferred, disputed and unknown. Record rival readings with their own evidence in interpretation claims. Date range has integer from, sort and to plus display. Sorting approximations must stay inside the interval. Unknown dates may omit the interval. Dimensions, if measured, have positive height and width in cm and a named component. A view crop inherits no physical scale automatically.

The validator checks internal references, URL syntax, duplicate identifiers, duplicate institution and accession pairs, repeated source URLs, edge identity, dates and rights completeness. The published rights ledger remains authoritative. The integration test must also check original URLs, route destinations, rights decisions, files and what actually renders. No structural check can decide whether a scholarly claim is true. Introduce incompatible changes as a new version with a separate reader and rollback test.

## R6d · Preparation for relative scale

[Measurement queue](scale-review.tsv) at 9f11abe. This is an editorial snapshot. Never use these classifications as permission to display a reproduction or as measurements for drawing a work. The four catalogue fields, inherited comparisons and existing image dimensions were read from the fully loaded site.

1. Exclude the six source-only rows first. Flag titles and medium lines mentioning details, crops, enlargements, composites, fragments, reverses or versos. Review the physical component manually where several measurements appear or sources conflict, including 13_1 and 13_5.
2. For triage only, look for a pair of numbers joined by a multiplication sign or x and ending in cm. The 191 records without such a pair may give heights, diameters, ranges or other units. Check their sources individually. Never substitute image pixels.
3. Assuming height then width solely to find possible errors, compare the ratio with the file dimensions. A relative difference above 2% flags 54 rows for investigation. This is a conservative screening choice. Even a perfect match could be a proportional crop. Check all 63 remaining candidates against photographs and source descriptions.
4. Before connecting [the calculation](relative-scale.js) to the page, require positive evidence for a frontal full view, matching component and linked measurement. Confirm the image decision against the rights register. Test 12_1 against a second verified full painting. Treat 12_10 as an unmeasured detail regardless of its parent’s size. The two competition reliefs 7_4 and 8_8 have the same stated dimensions but both files require edge checks.
5. The pure layout function reserves a box for a 170 cm reference figure. This is an illustrative height, with no assumption about period stature. Render a labelled silhouette, source links and an accessible explanation on screen. Preserve the existing fit and zoom, and keep independent detail exploration separate from scale mode. Do not stretch photographs to make them match.

Run `node tools/test-relative-scale.cjs`. Synthetic small and large examples check ratios, shared baseline and bounds. The inspection in the test is a fixture and must never be imported as a live approval. No comparison controls have been changed in this step.

## R6d · Live comparison

[The chart](compare.js) uses the shared NG186 record and thirteen additional photograph checks. For each approved view the table lists the exact local path, pixel width and height, physical height and width in cm, measured component and collection URL. Pixels check the file and never determine an object's size. Review any replacement photograph again even if its dimensions are unchanged. Keep the chart approximate because small margins may remain around the depicted surface. The 170 cm figure provides a common ruler. The bottom alignment makes no claim about installation.

For Washington 51 the support and painted surface differ. For the two competition reliefs the photographs include surrounds. The Arnolfini enlargement shows only part of NG186. Keep all four unscaled. Use the panel measurements for the two Portinari wings, including their fictive borders. Do not combine them into a reconstructed diptych.

Run `python tools/test-scale-photos.py` with Playwright and Chromium installed. Set CHROMIUM to an executable path if needed. The test decodes all approved photographs locally, checks dimensions and source fields, detects changes to the approved set and simulates a replacement. Review photographs and citations manually before extending the test list. To disable the feature, revert 2a06134 as a unit after checking for later edits to the entry point.

## R6d · Physical extents and estimates

The 14 calibrated photographs are still the only photos drawn directly at scale. A second table in [compare.js](compare.js) provides 115 additional object extents. These are independent of the reproduction decision. It is possible to compare the size of a framed painting without knowing how the photograph was cropped. The chart then uses a rectangle. A pair of end ticks indicates height only. The available width for the label is never displayed as a statue's width. For triptychs check whether the record describes the open ensemble. For prints compare sheets separately from plates. Keep disputed data and evidence links visible.

- The [Arnolfini enlargement](https://paullenz.github.io/art/#compare/12_1/12_10) is an estimate of the area shown. Match the greyscale detail to the full photograph by normalised cross-correlation. The best fit of candidate widths 300–370 px was 333 × 189 at (301, 160) in the 702 × 960 full image, correlation 0.987. The inscription, frame of the mirror and the woman's face agree. The Gallery gives 82.2 × 60 cm for the painting. Multiply 82.2 by 189/960 for height and 60 by 333/702 for width. Round to the nearest half centimetre. This assumes the full reproduction covers the painted area and explains why the chart marks the resulting 16 × 28.5 cm with dashes. It is not the mirror's diameter. Recheck on any file change.
- The [two Annunciations](https://paullenz.github.io/art/#compare/3_1/11_1) show two conflicting Uffizi widths for the Martini and Memmi group. Show the Italian figure as a working choice and cite the English record too. No averaging. [Rogier](https://paullenz.github.io/art/#compare/13_1/13_5) uses the collection height with a warning about the technical account. [Two Davids](https://paullenz.github.io/art/#compare/9_8/9_1) compare heights alone.
- A missing scale still means there is no defensible match in the tables, or the image is withheld. Do not estimate the size of a photographed interior or part of an ensemble from the resolution of the file.

### Further extent checks · 28 December 2026

The current total supersedes the first 115 outlines above. There are now 173 additional measurements or estimates beside the 14 calibrated photos, covering 187 of 340 early views. Seven estimates use dashed outlines, as do two disputed extents. The other 153 views lack an approved display extent, including the six source-only records. An outline represents a bounding box, even for an oval, a crucifix or an irregularly shaped ensemble. No new image permission follows from finding measurements.

- [Portinari and Lisbon](https://paullenz.github.io/art/#compare/20_4/21_4) use separate published measurements for the centre and both wings. The fully open spans of about 586 cm and 225 cm assume coplanar panels and ignore gaps and frames. [Gdańsk](https://paullenz.github.io/art/#compare/19_1/20_4) uses the taller wing and a span of about 306 cm. The notes in the chart link to each panel list and show the arithmetic.
- Uccello’s monument, the Persian Sibyl and Nelli’s Last Supper use approximate or rounded dimensions. The [two supper scenes](https://paullenz.github.io/art/#compare/74_1/25_3) are a useful check on metres and centimetres. [Isenheim](https://paullenz.github.io/art/#compare/66_5/66_6) uses two separate Musée Unterlinden records for two configurations.
- For reproduction decisions see [the rights audit](../RIGHTS-AUDIT.md). Edit compare.js and rebuild with [the reading compiler](../tools/build-readings.py) as documented in [the migration notes](../R6-ARCHITECTURE.md). The current browser scripts are generated.
