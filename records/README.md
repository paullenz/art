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
