---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 8
verses: 40
---
# 1 Chronicles 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 8
[[people/Benjamin|Benjamin]] became the father of [[people/Bela_2|Bela]] his firstborn, [[people/Ashbel|Ashbel]] the second, and [[people/Ehi|Aharah]] the third, ^1

[[people/Nohah|Nohah]] the fourth, and [[people/Rosh|Rapha]] the fifth. ^2

[[people/Bela_2|Bela]] had sons:  [[people/Ard|Addar]], and [[people/Gera|Gera]], and [[people/Abihud|Abihud]], ^3

and [[people/Abishua_2|Abishua]], and [[people/Naaman|Naaman]], and [[people/Ahoah|Ahoah]], ^4

and [[people/Gera_3|Gera]], and [[people/Muppim|Shephuphan]], and [[people/Huppim|Huram]]. ^5

These are the sons of [[people/Ehud_2|Ehud]]:  these are the heads of fathers' [houses] of the inhabitants of Geba, and they carried them captive to Manahath: ^6

and [[people/Naaman_3|Naaman]], and [[people/Ahijah_5|Ahijah]], and [[people/Gera_4|Gera]], he carried them captive: and he became the father of Uzza and [[people/Ahihud_2|Ahihud]]. ^7

[[people/Shaharaim|Shaharaim]] became the father of children in the field of Moab, after he had sent them away; [[people/Hushim_3|Hushim]] and [[people/Baara|Baara]] were his wives. ^8

He became the father of [[people/Hodesh|Hodesh]] his wife, [[people/Jobab_4|Jobab]], and [[people/Zibia|Zibia]], and [[people/Mesha_3|Mesha]], and [[people/Malcam|Malcam]], ^9

and [[people/Jeuz|Jeuz]], and Shachia, and [[people/Mirmah|Mirmah]].  These were his sons, heads of fathers' [houses]. ^10

Of [[people/Hushim_3|Hushim]] he became the father of [[people/Abitub|Abitub]] and [[people/Elpaal|Elpaal]]. ^11

The sons of [[people/Elpaal|Elpaal]]:  [[people/Eber_3|Eber]], and [[people/Misham|Misham]], and [[people/Shemed|Shemed]], who built Ono and Lod, with the towns of it; ^12

and [[people/Beriah_3|Beriah]], and [[people/Shema_3|Shema]], who were heads of fathers' [houses] of the inhabitants of Aijalon, who put to flight the inhabitants of Gath; ^13

and [[people/Ahio_2|Ahio]], [[people/Shashak|Shashak]], and [[people/Jeremoth_2|Jeremoth]], ^14

and [[people/Zebadiah|Zebadiah]], and [[people/Arad|Arad]], and [[people/Eder|Eder]], ^15

and [[people/Michael_5|Michael]], and [[people/Ishpah|Ishpah]], and [[people/Joha|Joha]], the sons of [[people/Beriah_3|Beriah]], ^16

and [[people/Zebadiah_2|Zebadiah]], and [[people/Meshullam_4|Meshullam]], and [[people/Hizki|Hizki]], and [[people/Heber_4|Heber]], ^17

and [[people/Ishmerai|Ishmerai]], and [[people/Izliah|Izliah]], and [[people/Jobab_5|Jobab]], the sons of [[people/Elpaal|Elpaal]], ^18

and [[people/Jakim|Jakim]], and [[people/Zichri_2|Zichri]], and [[people/Zabdi_2|Zabdi]], ^19

and [[people/Elienai|Elienai]], and [[people/Zillethai|Zillethai]], and [[people/Eliel_2|Eliel]], ^20

and [[people/Adaiah_3|Adaiah]], and [[people/Beraiah|Beraiah]], and [[people/Shimrath|Shimrath]], the sons of [[people/Shema_3|Shimei]], ^21

and [[people/Ishpan|Ishpan]], and [[people/Eber_4|Eber]], and [[people/Eliel_3|Eliel]], ^22

and [[people/Abdon_2|Abdon]], and [[people/Zichri_3|Zichri]], and [[people/Hanan|Hanan]], ^23

and [[people/Hananiah_2|Hananiah]], and [[people/Elam_2|Elam]], and [[people/Anthothijah|Anthothijah]], ^24

and [[people/Iphdeiah|Iphdeiah]], and [[people/Penuel_2|Penuel]], the sons of [[people/Shashak|Shashak]], ^25

and [[people/Shamsherai|Shamsherai]], and [[people/Shehariah|Shehariah]], and [[people/Athaliah_2|Athaliah]], ^26

and [[people/Jaareshiah|Jaareshiah]], and [[people/Elijah_2|Elijah]], and [[people/Zichri_4|Zichri]], the sons of [[people/Jeremoth_2|Jeroham]]. ^27

These were heads of fathers' [houses] throughout their generations, chief men:  these lived in Jerusalem. ^28

In Gibeon there lived the father of Gibeon, [Jeiel], whose wife's name was [[people/Maacah_6|Maacah]]; ^29

and his firstborn son [[people/Abdon_3|Abdon]], and [[people/Zur_3|Zur]], and [[people/Kish_2|Kish]], and [[people/Baal_2|Baal]], and [[people/Nadab_4|Nadab]], ^30

and [[people/Gedor_3|Gedor]], and [[people/Ahio_3|Ahio]], and [[people/Zecher|Zecher]]. ^31

[[people/Mikloth|Mikloth]] became the father of [[people/Shimeah|Shimeah]].  They also lived with their brothers in Jerusalem, over against their brothers. ^32

[[people/Ner|Ner]] became the father of [[people/Kish|Kish]]; and Kish became the father of [[people/Saul|Saul]]; and Saul became the father of [[people/Jonathan_2|Jonathan]], and Malchishua, and [[people/Ishvi_2|Abinadab]], and [[people/Ish-bosheth|Eshbaal]]. ^33

The son of [[people/Jonathan_2|Jonathan]] was Merib Baal; and Merib Baal became the father of [[people/Mica|Micah]]. ^34

The sons of [[people/Mica|Micah]]:  [[people/Pithon|Pithon]], and [[people/Melech|Melech]], and [[people/Tarea|Tarea]], and [[people/Ahaz_2|Ahaz]]. ^35

[[people/Ahaz_2|Ahaz]] became the father of [[people/Jehoaddah|Jehoaddah]]; and Jehoaddah became the father of [[people/Alemeth_2|Alemeth]], and [[people/Azmaveth_2|Azmaveth]], and [[people/Zimri_3|Zimri]]; and Zimri became the father of [[people/Moza_2|Moza]]. ^36

[[people/Moza_2|Moza]] became the father of [[people/Binea|Binea]]; [[people/Raphah_2|Raphah]] was his son, [[people/Eleasah_2|Eleasah]] his son, [[people/Azel|Azel]] his son. ^37

[[people/Azel|Azel]] had six sons, whose names are these:  [[people/Azrikam_2|Azrikam]], [[people/Bocheru|Bocheru]], and [[people/Ishmael_3|Ishmael]], and [[people/Sheariah|Sheariah]], and [[people/Obadiah_4|Obadiah]], and [[people/Hanan_2|Hanan]]. All these were the sons of Azel. ^38

The sons of [[people/Eshek|Eshek]] his brother:  [[people/Ulam_2|Ulam]] his firstborn, [[people/Jeush_3|Jeush]] the second, and [[people/Eliphelet_4|Eliphelet]] the third. ^39

The sons of [[people/Ulam_2|Ulam]] were mighty men of valor, archers, and had many sons, and sons' sons, one hundred fifty. All these were of the sons of [[people/Benjamin|Benjamin]]. ^40

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```