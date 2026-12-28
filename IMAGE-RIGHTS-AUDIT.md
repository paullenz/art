# Image reuse and search-indexing review · 27 December 2026

## Scope and results

This is a documented source-metadata audit, not a guarantee of copyright clearance in every jurisdiction or proof that every previously stored bitmap matches its source. Distinguish the age/rights of the underlying object from those of a photograph or scan. Use current museum or Commons file terms for each image, not a site-wide assumption. The related machine-readable source check is [image-rights-audit-20261227.json](image-rights-audit-20261227.json).

### Selected catalogue — 380 records

- 372 image-bearing records: 249 Commons sources queried successfully against current Wikimedia Commons file metadata (all have a recognized public-domain, CC0, CC BY or CC BY-SA status); 119 direct Metropolitan Museum sources (114 current Open Access object API responses confirm public domain and an available reproduction, five recent Cranach objects confirmed by the saved object JSON from their earlier acquisition because the current API returned 403); four new direct Städel and Alte Pinakothek collection images with Public Domain and CC BY-SA 4.0 statements respectively.
- Eight contemporary-art records link to the authorised external source; no copyrighted image embedded.
- All curated entries have an image credit and a source link. For Commons figures, check the exact file description as well as the underlying artwork. Figure credits link to the image source and, where applicable, explicit Creative Commons licence.
- Two corrections: Leonardo, Adoration of the Magi (22_4), photograph by Justin Benttinen; Giorgione, Old Woman (29_11), photograph by Didier Descouens. The preceding generic public-domain artwork credit was insufficient for these photographs. Both are CC BY-SA 4.0; retain original credit, explicit licence and resizing statement. State resizing on other CC BY/SA curated image credits when not already recorded. Keep derivatives under the applicable share-alike terms; no additional restrictions.
- New Grünewald images: three Isenheim configurations are CC0 photographs/reconstructions by Gsimonov, dated December 2023; one Stuppach Madonna reproduction has a public-domain label on Commons; Saint Lawrence and Cyriacus are Public Domain per Städel; The Mocking of Christ and St Erasmus and St Maurice are CC BY-SA 4.0 per Alte Pinakothek. Each is visually checked against the object subject; images resized without other edits. Three configurations are records of the same ensemble; Heller wings belong to the same retable. Do not treat image records as counts of separate works.

### Wider Commons study collection — 35 artist files, 4,444 records before display deduplication

- All records contain a source link, attributed creator field, licence label and filename.
- 3,601 have recognized metadata categories (documented public domain, CC0, CC BY or CC BY-SA; not a fresh verification of every original file).
- 835 say “Check file details”; a further eight say “PDM-owner”, with no licence URL. These 843 records remain searchable and retain their original links but are **source-link-only**: no embedded thumbnail or image, no enlarged viewer access. The viewer's next/previous navigation excludes them, not just the initial card.
- Remaining work: requery individual Commons file-page metadata for all archive records, verify photographer, licence, source match and restrictions; reinstate source-only records only upon documented suitable terms. Record a timestamp and preserve the archive metadata. Review known licences periodically in case a file is deleted, reattributed or its licensing information changes. Assess precise underlying-object rights, photographs of three-dimensional works and living artists separately; do not use modern photographs simply because objects are old. Review thumbnail and other reuse contexts, cropped banner, duplicate or detail records, and collection credit requirements. Follow up on API failures rather than claim an unconditional clearance. Modern protected objects stay external-link-only.

## Search visibility and crawling

The published project is hosted publicly at https://paullenz.github.io/art/. Add a robots meta directive (noindex, nofollow, noimageindex, nosnippet) in the single HTML shell, including all hash-routed art and course pages. Search engines that respect it should not list these pages once recrawled, and noindex does not password-protect the site or prevent an arbitrary crawler from accessing a public URL. Direct image and asset URLs and the public repository are not covered by the HTML directive.

No host-level robots.txt was found at https://paullenz.github.io/robots.txt and no existing paullenz/paullenz.github.io repository was accessible (404). An art/robots.txt is not the host robots file. A host-level rule such as Disallow: /art/ would ask compliant crawlers not to crawl the path, but might prevent them seeing noindex, and can leave a bare URL indexed if linked elsewhere. If desired, set up or use the account-level Pages root only with separate approval, preserve other projects' paths, and decide sequencing of indexing exclusion versus crawler disallow. For guaranteed non-public access, move to access-controlled hosting; public Pages is not a private study platform. No change to other repositories or Pages projects was made.

References: [Google robots meta specification](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), [Google on noindex and crawling](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [Google robots.txt guide](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).


## Upper Rhine additions

Six Met Open Access images, unchanged primaryImageSmall files. Public-domain flag checked per object. Schongauer 336142, 336159 and 336167. Baldung 336235 (grey second state), 416644 and 336237. Each work links to its own collection record. The first state is a separate textual reference only.


## Augsburg and Regensburg

Six unchanged Met Open Access primaryImageSmall reproductions, checked individually for the public-domain flag and linked to collection records. Burgkmair 336203, 336204 and 431206. Altdorfer 336256, 428955 and 430256. The modern sculpture batch remains in research/sculpture.js but is no longer loaded. It contained eight source-only records.

## Würzburg sculpture

Met 470315 and 471993, public-domain flag confirmed, unmodified primaryImageSmall files. Cleveland Museum of Art 1959.42 and 1959.43, CC0 recorded on each collection page, unmodified web images. The standing bishop retains the workshop attribution.

## Holbein family

Städel HM 6–9 and HM 19 use the museum’s public-domain collection images, including the museum’s own highlighting of the outer wings. Five Commons files (Berlin sons, Basel boys, Hermitage portrait and Folger Utopia) each returned Public domain in imageinfo. Source files and museum records are linked separately where available. The Folger sheet is distinct from the Portuguese copy. Original JPEGs and supplied thumbnails kept unchanged.

### R3 correction · 28 December 2026 · Titian, Pietà (30_16)

The [exact Commons file](https://commons.wikimedia.org/wiki/File:Accademia_-_Piet%C3%A0_by_Titian.jpg#Licensing) has separate artwork and photograph sections. The former carries a public-domain mark; the latter identifies a self-photographed image taken 4 November 2016 by Didier Descouens, explicitly licensed CC BY-SA 4.0. The earlier aggregate metadata audit selected the underlying work’s public-domain label. Corrected the site and current gallery register to the photograph licence, with photographer, source, licence link, resizing and same-licence statement. Existing 1280 × 1295 bitmap retained; no new image embedded. 340 early views: 190 public-domain labels, 88 CC0, 62 attribution licences. The dated JSON remains historical evidence of the automated audit, not a current clearance decision. Other Italian notices, 140_1 and 29_12 remain open.

### R3 correction · 28 December 2026 · Tintoretto photographs and seven existing views

The [Miracle of the Slave photograph](https://commons.wikimedia.org/wiki/File:Tintoretto_-_Miracle_of_the_Slave.jpg#Licensing) identifies Gleb Simonov and expressly dedicates the photograph under CC0 1.0. The generic API label described it as public domain. The on-site credit now names Simonov, links the dedication, and records resizing. The [Rescue of Saint Mark’s Body photograph](https://commons.wikimedia.org/wiki/File:Jacopo_Tintoretto_-_St_Mark%27s_Body_Brought_to_Venice.jpg#Licensing) also identifies Simonov. This file carries a Public Domain Mark. The file page does not give a separate CC0 dedication. The credit now retains the separate photographer and the mark as stated.

Compared all seven existing course images (32_3, 33_3, 33_5, 33_4, 34_7, 34_2 and 34_4) with their exact Commons file versions, then corroborated object identity in museum or scholarly records. The 33_5 view includes decorative surround and cannot be used as a direct measurement of the oval canvas. Attribution and conditions for these existing files are recorded in the gallery register. No new image embedded. The correction moves one view from the public-domain column to CC0.

### R3 follow-up · 28 December 2026 · Berlin, Bosch and the Tempest illustration

- **140_1**. The local JPEG matched the Commons/Google Arts & Culture crop. The partner record gives bpk copyright wording. The [current Berlin collection record](https://search.smb.museum/object/obj-954946) identifies the same drawing (KdZ 2507), credits Jörg P. Anders and explicitly applies Public Domain Mark 1.0 to its own photograph. That image has a wider view showing the paper edges. The site now serves the museum’s unaltered 1200 × 841 px web JPEG. The record ID, comparison and saved notes remain available.
- **21_7**. The local 960 × 632 px JPEG matched the [exact Commons thumbnail](https://commons.wikimedia.org/wiki/File:Bosch_-_Haywain_Triptych.jpg) byte for byte. Commons applies PD-Art and names an unspecified subscription art database for the source. The displayed credit records the mark and the unknown photographer. An independent basis for the database reproduction terms remains open. Cataloguing now gives Prado P002052 and distinguishes the overall triptych measurements from the cropped reproduction.
- **29_12**. The legacy scan and [original journal index](https://bollettinodarte.cultura.gov.it/?p=6242) still do not establish the publication and plate used for the scan. The article PDF was unavailable at its legacy destination. The [Bavarian Academy’s publication, figure 2](https://archiv.badw.de/de/041766593/041766593.pdf#page=9), reproduces a documented composite radiograph credited to Rapp 1998, p. 63, fig. 35. The old JPEG is withdrawn from the site and the existing record, Week 22 activity and comparison now point to the published figure. The original sketchbook and lesson keys are retained. No permission to republish figure 2 is inferred.
- **Current totals**. 340 pre-1600 catalogue views, 339 embedded reproductions (188 public domain, 89 CC0, 62 attribution licences) and one link-only record. One replacement of the same drawing, one reproduction withdrawn and no additional works. Italian heritage notices and the Haywain upstream terms remain open.

### R3-21_7 · 28 December 2026 · Open Haywain

Withheld the [previous scan](https://commons.wikimedia.org/?curid=23521581). The Commons PD-Art statement does not identify the supplying subscription database or photographer. Neither the scan of a 2005 publication nor copies of the Bosch Project photography supplied a separate upstream reuse statement in this review. Reconsider hosting only with adequate reproduction evidence. No conclusion about the copyright status of the original painting follows from this decision.

The [study](https://paullenz.github.io/art/#21_7) links directly to [BRCP catalogue 20, Prado 2052](https://boschproject.org/#/artworks/The_Haywain_Prado). Checked the displayed closed shutters and the three open panels below them. Preserved the comparison, notes and Week 21. The separately sourced closed view 21_6 is unchanged. Current inventory 340 structured records, 338 embeds (187 public domain, 89 CC0, 62 attribution), two source-only records (21_7 and 29_12). Italian notices remain open.


### R3-IT and R3-ARCHIVE · 28 December 2026 · Withhold on doubt

Paul’s current instruction supersedes earlier display decisions. Where reuse is doubtful, do not embed the reproduction. Keep the record, source link and notes. Before reinstating any image, establish the terms for that particular reproduction, check the credit and update both registers. No permission has been requested or inferred from a fee exemption. [Article 108, including 3-bis](https://isontina.cultura.gov.it/storage/documenti-pdf/dlgs_42_2004_art.108_aggiornato.pdf) and the guidance below inform the outstanding review.

Removed four further JPEGs from the published tree. The Italian studies link to the exact source views with the original warnings and institution guidance. Week 23 presents the three observation prompts beside a source link without loading the painting into the zoom tool.

- [23_3](https://paullenz.github.io/art/#23_3) · Verrocchio, Christ and Saint Thomas inside Orsanmichele. [Mongolo1984, CC BY-SA 3.0](https://commons.wikimedia.org/?curid=35691561). [Bargello services](https://bargellomusei.it/en/services/).
- [27_1](https://paullenz.github.io/art/#27_1) · Michelangelo, David in the Tribuna. [Commonists, CC BY-SA 4.0](https://commons.wikimedia.org/?curid=110947601). [Florence concessions](https://www.galleriaaccademiafirenze.it/en/concession/).
- [34_8](https://paullenz.github.io/art/#34_8) · Veronese, Feast in the House of Levi. [Edited Commons view](https://commons.wikimedia.org/?curid=89347009). [Venice photographic archive](https://www.gallerieaccademia.it/en/collections/image-use-request/).
- [21_6](https://paullenz.github.io/art/#21_6) · [Former Commons exterior](https://commons.wikimedia.org/?curid=104294850). Like the open version, the closed wings can be studied at [BRCP catalogue 20](https://boschproject.org/#/artworks/The_Haywain_Prado). Upstream reproduction terms remain unverified.

All 49 flagged Italian archive records are source links only, including six already withheld. Also withheld the two remaining presumed photographer credits without independent confirmation (a9/104 and a27/158), and both Haywain archive photographs (a21/72 and a21/113). The earlier proof of authorship from upload histories remains recorded for 8_4, 79_2 and a27/153. No change to archive source metadata. Records remain searchable without thumbnail or enlargement. Count before deduplication 3,554 display-eligible and 890 links only across 4,444 records. All 340 curated records remain, with 334 embedded views (185 public domain, 89 CC0, 60 attribution licences) and six source links only.
