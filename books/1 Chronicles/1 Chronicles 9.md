---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 9
verses: 44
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
## Chapter 9
So all Israel were reckoned by genealogies; and behold, they are written in the book of the kings of Israel:  and Judah was carried away captive to Babylon for their disobedience. ^1

Now the first inhabitants who lived in their possessions in their cities were Israel, the priests, the Levites, and the Nethinim. ^2

In Jerusalem lived of the children of [[people/Judah|Judah]], and of the children of [[people/Benjamin|Benjamin]], and of the children of [[people/Ephraim|Ephraim]] and [[people/Manasseh|Manasseh]]: ^3

[[people/Uthai|Uthai]] the son of [[people/Ammihud_5|Ammihud]], the son of [[people/Omri_3|Omri]], the son of [[people/Imri|Imri]], the son of [[people/Bani_3|Bani]], of the children of [[people/Perez|Perez]] the son of [[people/Judah|Judah]]. ^4

Of the Shilonites:  [[people/Asaiah_4|Asaiah]] the firstborn, and his sons. ^5

Of the sons of [[people/Zerah_3|Zerah]]:  [[people/Jeuel|Jeuel]], and their brothers, six hundred ninety. ^6

Of the sons of [[people/Benjamin|Benjamin]]:  [[people/Sallu|Sallu]] the son of Meshullam, the son of [[people/Hodaviah_4|Hodaviah]], the son of [[people/Hassenuah|Hassenuah]], ^7

and [[people/Ibneiah|Ibneiah]] the son of [[people/Jeroham_2|Jeroham]], and [[people/Elah_5|Elah]] the son of [[people/Uzzi_4|Uzzi]], the son of [[people/Michri|Michri]], and [[people/Meshullam_5|Meshullam]] the son of [[people/Shephatiah_2|Shephatiah]], the son of [[people/Reuel_3|Reuel]], the son of [[people/Ibnijah|Ibnijah]]; ^8

and their brothers, according to their generations, nine hundred fifty-six. All these men were heads of fathers' [houses] by their fathers' houses. ^9

Of the priests:  [[people/Jedaiah_2|Jedaiah]], and [[people/Jehoiarib|Jehoiarib]], [[people/Jachin_2|Jachin]], ^10

and [[people/Azariah_7|Azariah]] the son of [[people/Hilkiah_3|Hilkiah]], the son of [[people/Shallum_6|Meshullam]], the son of [[people/Zadok_3|Zadok]], the son of [[people/Meraioth_2|Meraioth]], the son of [[people/Ahitub_3|Ahitub]], the ruler of the house of [[people/YHVH|God]]; ^11

and [[people/Adaiah_4|Adaiah]] the son of [[people/Jeroham_3|Jeroham]], the son of [[people/Pashhur|Pashhur]], the son of [[people/Malchijah_2|Malchijah]], and [[people/Maasai|Maasai]] the son of [[people/Adiel_2|Adiel]], the son of [[people/Jahzerah|Jahzerah]], the son of [[people/Meshullam_6|Meshullam]], the son of [[people/Meshillemith|Meshillemith]], the son of [[people/Immer|Immer]]; ^12

and their brothers, heads of their fathers' houses, one thousand seven hundred sixty; very able men for the work of the service of the house of [[people/YHVH|God]]. ^13

Of the Levites:  [[people/Shemaiah_5|Shemaiah]] the son of [[people/Hasshub|Hasshub]], the son of [[people/Azrikam_3|Azrikam]], the son of [[people/Hashabiah|Hashabiah]], of the sons of [[people/Merari|Merari]]; ^14

and [[people/Bakbakkar|Bakbakkar]], [[people/Heresh|Heresh]], and [[people/Galal|Galal]], and [[people/Mattaniah_2|Mattaniah]] the son of [[people/Mica_2|Mica]], the son of [[people/Zichri_5|Zichri]], the son of [[people/Asaph_3|Asaph]], ^15

and [[people/Obadiah_5|Obadiah]] the son of [[people/Shemaiah_6|Shemaiah]], the son of [[people/Galal|Galal]], the son of [[people/Jeduthun|Jeduthun]], and [[people/Berechiah_3|Berechiah]] the son of [[people/Asa_2|Asa]], the son of [[people/Elkanah_6|Elkanah]], who lived in the villages of the Netophathites. ^16

The porters:  [[people/Shallum_7|Shallum]], and [[people/Akkub_2|Akkub]], and [[people/Talmon|Talmon]], and [[people/Ahiman_2|Ahiman]], and their brothers (Shallum was the chief), ^17

who hitherto [waited] in the king's gate eastward: they were the porters for the camp of the children of [[people/Levi|Levi]]. ^18

[[people/Shallum_7|Shallum]] the son of [[people/Kore|Kore]], the son of [[people/Abiasaph|Ebiasaph]], the son of [[people/Korah_3|Korah]], and his brothers, of his father's house, the Korahites, were over the work of the service, keepers of the thresholds of the tent: and their fathers had been over the camp of Yahweh, keepers of the entry. ^19

[[people/Phinehas|Phinehas]] the son of [[people/Eleazar|Eleazar]] was ruler over them in time past, [and] Yahweh was with him. ^20

[[people/Zechariah_4|Zechariah]] the son of [[people/Shallum_7|Meshelemiah]] was porter of the door of the tent of meeting. ^21

All these who were chosen to be porters in the thresholds were two hundred and twelve.  These were reckoned by genealogy in their villages, whom [[people/David|David]] and [[people/Samuel|Samuel]] the seer did ordain in their office of trust. ^22

So they and their children had the oversight of the gates of the house of Yahweh, even the house of the tent, by wards. ^23

On the four sides were the porters, toward the east, west, north, and south. ^24

Their brothers, in their villages, were to come in every seven days from time to time to be with them: ^25

for the four chief porters, who were Levites, were in an office of trust, and were over the chambers and over the treasuries in the house of [[people/YHVH|God]]. ^26

They lodged round about the house of [[people/YHVH|God]], because the charge [of it] was on them; and to them pertained the opening of it morning by morning. ^27

Certain of them had charge of the vessels of service; for by count were these brought in and by count were these taken out. ^28

Some of them also were appointed over the furniture, and over all the vessels of the sanctuary, and over the fine flour, and the wine, and the oil, and the frankincense, and the spices. ^29

Some of the sons of the priests prepared the confection of the spices. ^30

[[people/Mattithiah|Mattithiah]], one of the Levites, who was the firstborn of [[people/Shallum_7|Shallum]] the Korahite, had the office of trust over the things that were baked in pans. ^31

Some of their brothers, of the sons of the Kohathites, were over the show bread, to prepare it every Sabbath. ^32

These are the singers, heads of fathers' [houses] of the Levites, [who lived] in the chambers [and were] free [from other service]; for they were employed in their work day and night. ^33

These were heads of fathers' [houses] of the Levites, throughout their generations, chief men:  these lived at Jerusalem. ^34

In Gibeon there lived the father of Gibeon, [[people/Jeiel_2|Jeiel]], whose wife's name was [[people/Maacah_6|Maacah]]: ^35

and his firstborn son [[people/Abdon_3|Abdon]], and [[people/Zur_3|Zur]], and [[people/Kish_2|Kish]], and [[people/Baal_2|Baal]], and [[people/Ner|Ner]], and [[people/Nadab_4|Nadab]], ^36

and [[people/Gedor_3|Gedor]], and [[people/Ahio_3|Ahio]], and [[people/Zecher|Zechariah]], and [[people/Mikloth|Mikloth]]. ^37

[[people/Mikloth|Mikloth]] became the father of [[people/Shimeah|Shimeam]].  They also lived with their brothers in Jerusalem, over against their brothers. ^38

[[people/Ner|Ner]] became the father of [[people/Kish|Kish]]; and Kish became the father of [[people/Saul|Saul]]; and Saul became the father of [[people/Jonathan_2|Jonathan]], and Malchishua, and [[people/Ishvi_2|Abinadab]], and [[people/Ish-bosheth|Eshbaal]]. ^39

The son of [[people/Jonathan_2|Jonathan]] was Merib Baal; and Merib Baal became the father of [[people/Mica|Micah]]. ^40

The sons of [[people/Mica|Micah]]:  [[people/Pithon|Pithon]], and [[people/Melech|Melech]], and [[people/Tarea|Tahrea]], [and Ahaz]. ^41

[[people/Ahaz_2|Ahaz]] became the father of [[people/Jehoaddah|Jarah]]; and Jarah became the father of [[people/Alemeth_2|Alemeth]], and [[people/Azmaveth_2|Azmaveth]], and [[people/Zimri_3|Zimri]]; and Zimri became the father of [[people/Moza_2|Moza]]; ^42

and [[people/Moza_2|Moza]] became the father of [[people/Binea|Binea]]; and [[people/Raphah_2|Rephaiah]] his son, [[people/Eleasah_2|Eleasah]] his son, [[people/Azel|Azel]] his son. ^43

[[people/Azel|Azel]] had six sons, whose names are these:  [[people/Azrikam_2|Azrikam]], [[people/Bocheru|Bocheru]], and [[people/Ishmael_3|Ishmael]], and [[people/Sheariah|Sheariah]], and [[people/Obadiah_4|Obadiah]], and [[people/Hanan_2|Hanan]]: these were the sons of Azel. ^44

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