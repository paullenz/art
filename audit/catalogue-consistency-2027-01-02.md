# Catalogue consistency review, 2 January 2027

This review covers the public edition through 1600. The catalogue contains 946 picture entries, including details, the two sides of objects, technical images and 23 links to images held elsewhere. Several objects belong to ensembles. A count of entries cannot supply a count of distinct objects.

## Method

We compared dates, credits, profile associations and titles in the rendered edition and searched by maker across the 294 public profiles. The source checks below concern selected claims. They do not establish the accuracy of every passage. Where sources disagree we identify the catalogue or present both accounts.

The links in `pictureSets` record 93 relationships involving 221 entries. These include separate impressions, groups of panels, leaves from one manuscript and photographs of a single work. This is a curated list and does not purport to cover every related object.

## Selected sources by catalogue reference

### a157, 157_1, 157_2

El Greco’s November 1597 agreements and the two proposed arrangements of the Toledo chapel.

- <https://www.cofradiainternacionaldeinvestigadores.com/wp-content/uploads/2020/06/01-BERESIT-XI.pdf#page=44>
- <https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/spanish-painting-15th-19th-centuries.pdf#page=67>
- <https://www.nationalgallery.gr/wp-content/uploads/2021/10/theotokopoulos_both.pdf#page=94>
- <https://santotome.org/festival-de-organo-2018-en-santo-tome/>

### a289, a302, a330

Eworth’s revised dates, the 1540 testimony of Cristóvão de Figueiredo and the distinction between England and East Anglia.

- <https://doi.org/10.1093/ref:odnb/37404>
- <https://eviterbo.fcsh.unl.pt/wiki/Garcia_Fernandes_%281%29>
- <https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/the-wilton-diptych>

### a19, a43

Memling’s birth and the destination of the Last Judgement. Dürer’s birth and place among the children.

- <https://vlaamsekunstcollectie.be/en/creators/hans-memling>
- <https://www.mng.gda.pl/tryptyk/>
- <https://sammlung.staedelmuseum.de/en/person/duerer-albrecht>

### 12_0, 43_30, 44_4

The red chaperon, the date on a copy after Dürer and the identification of the Wedigh sitter.

- <https://www.nationalgallery.org.uk/paintings/jan-van-eyck-portrait-of-a-man-self-portrait>
- <https://www.nationalgallery.org.uk/paintings/after-albrecht-durer-the-painter-s-father>
- <https://www.metmuseum.org/art/collection/search/436658>

### 17_12, 17_13, 1_6, 15_4

Botticelli’s materials and dimensions, the date of Duccio’s commission and the London San Romano panel.

- <https://www.uffizi.it/en/artworks/botticelli-spring>
- <https://www.uffizi.it/en/artworks/birth-of-venus>
- <https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna>
- <https://www.nationalgallery.org.uk/paintings/paolo-uccello-the-battle-of-san-romano>

### 31_10, 358_1, 222_3

Source drawings for Lazarus, the source of a Carracci print and an undated copy after Dürer.

- <https://www.nationalgallery.org.uk/paintings/sebastiano-del-piombo-incorporating-designs-by-michelangelo-the-raising-of-lazarus>
- <https://www.metmuseum.org/art/collection/search/717599>
- <https://www.metmuseum.org/art/collection/search/387743>

### 42_1, 42_8, 350_1

The Harvesters and the two impressions of The Alchemist. Washington gives about 1558 and New York gives after 1558.

- <https://www.metmuseum.org/art/collection/search/435809>
- <https://www.nga.gov/artworks/52140-alchemist>
- <https://www.metmuseum.org/art/collection/search/366817>

### 127_1, 128_1, 128_2

Designs and workshops in Brussels. The Pannemakers share one profile. Their probable contributions differ.

- <https://www.metmuseum.org/art/collection/search/192746>
- <https://www.metmuseum.org/art/collection/search/459205>
- <https://www.metmuseum.org/art/collection/search/230643>

### 44_6, 44_7, 136_1, 137_3, 143_1, 143_2

Designers, block cutters, printing dates and the use of the paper for highlights.

- <https://www.metmuseum.org/art/collection/search/365207>
- <https://www.metmuseum.org/art/collection/search/336310>
- <https://www.metmuseum.org/art/collection/search/336235>
- <https://www.metmuseum.org/art/collection/search/431206>
- <https://www.metmuseum.org/art/collection/search/430728>
- <https://www.metmuseum.org/art/collection/search/430742>

### 135_3, 353_1, 354_2

Printmakers and sources of the designs.

- <https://www.metmuseum.org/art/collection/search/336167>
- <https://www.rijksmuseum.nl/en/collection/object/Aanbidding-der-koningen-familie--91574489604033b785191d060d72682b>
- <https://www.metmuseum.org/art/collection/search/343580>

### 203_3, 22_101, 318_1

The silk curtain and its mount, the hand responsible for the inscriptions on the Venice sheet and the attribution of the prayer book.

- <https://www.metmuseum.org/art/collection/search/451094>
- <https://www.nationalgallery.org.uk/media/15705/exhibition-guide_leonardo-da-vinci.pdf#page=32>
- <https://www.metmuseum.org/art/collection/search/471883>

### NG3070, NG2487, NG1410

Supports, media and identification of the London panels.

- <https://www.nationalgallery.org.uk/paintings/cosimo-tura-a-muse-calliope>
- <https://www.nationalgallery.org.uk/paintings/francesco-francia-bartolomeo-bianchini>
- <https://www.nationalgallery.org.uk/paintings/ambrogio-bergognone-the-virgin-and-child>

## Repeatable checks

Run `python tools/test-catalogue-accuracy.py` and `python tools/test-collection-search.py` from the repository root with Playwright and the CHROMIUM environment variable set to the browser executable. The first checks the published catalogue data, links between views, attributed works, date filters, names and representative rendered pages. The second covers search, navigation and result layout at three viewport widths.
