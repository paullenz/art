// AR29 Package 8. Source-route audit for the existing 24-week syllabus.
const sourceAudit29 = [
  [1,'a30 a32','2 readings · 24 source references'],
  [2,'t5 a0 a2','3 readings · 50 source references'],
  [3,'t2 a0 a2','3 readings · 51 source references'],
  [4,'t0 a6','2 readings · 21 source references'],
  [5,'t1 t2 a1','3 readings · 36 source references'],
  [6,'t5 a1 a2','3 readings · 46 source references'],
  [7,'t6 a4 t3','3 readings · 46 source references'],
  [8,'t7 a3 a4','3 readings · 52 source references'],
  [9,'t8 a6 a12','3 readings · 41 source references'],
  [10,'a25 t6 a23','3 readings · 49 source references'],
  [11,'t9 t12 a8','3 readings · 71 source references'],
  [12,'a9 t11 a10','3 readings · 54 source references'],
  [13,'t13 t14 a12','3 readings · 47 source references'],
  [14,'t14 a12','2 readings · 28 source references'],
  [15,'a13 a20 a19','3 readings · 60 source references'],
  [16,'a20 a25 t16','3 readings · 47 source references'],
  [17,'t19 a17 a24','3 readings · 47 source references'],
  [18,'a17 t19','2 readings · 32 source references'],
  [19,'t21 a22 t20','3 readings · 41 source references'],
  [20,'t23 a26 t24','3 readings · 49 source references'],
  [21,'t22 a21','2 readings · 31 source references'],
  [22,'t25 a29 a30','3 readings · 35 source references'],
  [23,'a34 a33 t26','3 readings · 32 source references'],
  [24,'t5 t23 t26','3 readings · 35 source references']
 ]
function sourceAuditPanel(){
 return `<details class="courseBox sourceAudit"><summary>Source route audit · 24 weeks</summary>
 <p>The required route contains 1,025 cited placements, 623 distinct source records and 591 unique URLs. Every placement has a destination. A source label is treated as a locator only when it names the author or institution, the edition or object record where relevant, and a page, section, paragraph or other usable position. A blocked URL is recorded as an access problem. It is not counted as a missing citation.</p>
 <p>For a book or article, record the author, title, edition or journal, translator when the text is translated, and the page or section used. For a museum or collection record, record the institution, object title or accession number, and the paragraph or field used. If a page fails to open, keep the citation and use the accessible alternative named in the source seminar or audit. Do not silently replace a source with a summary.</p>
 <table><thead><tr><th>Week</th><th>Required readings</th><th>Coverage checked</th></tr></thead><tbody>${sourceAudit29.map(([n,ids,count])=>`<tr><th>${n}</th><td>${ids}</td><td>${count}</td></tr>`).join('')}</tbody></table>
 <p class="hint">The next audit records direct access results separately from author, edition, translator and locator checks. The course can therefore be followed without assuming that a paid or temporarily blocked page is available.</p>
 </details>`
}
