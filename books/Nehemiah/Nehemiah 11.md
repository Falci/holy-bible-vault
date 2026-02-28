---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 11
verses: 36
---
# Nehemiah 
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
## Chapter 11
The princes of the people lived in Jerusalem:  the rest of the people also cast lots, to bring one of ten to dwell in Jerusalem the holy city, and nine parts in the [other] cities. ^1

The people blessed all the men who willingly offered themselves to dwell in Jerusalem. ^2

Now these are the chiefs of the province who lived in Jerusalem: but in the cities of Judah lived everyone in his possession in their cities, [to wit], Israel, the priests, and the Levites, and the Nethinim, and the children of [[people/Solomon|Solomon]]'s servants. ^3

In Jerusalem lived certain of the children of [[people/Judah|Judah]], and of the children of [[people/Benjamin|Benjamin]].  Of the children of Judah:  [[people/Athaiah|Athaiah]] the son of [[people/Uzziah_3|Uzziah]], the son of [[people/Zechariah_19|Zechariah]], the son of [[people/Amariah_7|Amariah]], the son of [[people/Shephatiah_7|Shephatiah]], the son of [[people/Mahalalel_2|Mahalalel]], of the children of [[people/Perez|Perez]]; ^4

and [[people/Maaseiah_11|Maaseiah]] the son of [[people/Baruch_3|Baruch]], the son of Colhozeh, the son of [[people/Hazaiah|Hazaiah]], the son of [[people/Adaiah_8|Adaiah]], the son of [[people/Joiarib_2|Joiarib]], the son of [[people/Zechariah_20|Zechariah]], the son of [[people/Ahijah|the Shilonite]]. ^5

All the sons of [[people/Perez|Perez]] who lived in Jerusalem were four hundred sixty-eight valiant men. ^6

These are the sons of [[people/Benjamin|Benjamin]]:  [[people/Sallu_2|Sallu]] the son of [[people/Meshullam_14|Meshullam]], the son of [[people/Joed|Joed]], the son of [[people/Pedaiah_6|Pedaiah]], the son of [[people/Kolaiah|Kolaiah]], the son of [[people/Maaseiah_12|Maaseiah]], the son of [[people/Ithiel|Ithiel]], the son of [[people/Jeshaiah_5|Jeshaiah]]. ^7

After him [[people/Gabbai|Gabbai]], [[people/Sallai|Sallai]], nine hundred twenty-eight. ^8

[[people/Joel_10|Joel]] the son of [[people/Zichri_11|Zichri]] was their overseer; and [[people/Judah_3|Judah]] the son of [[people/Hassenuah_2|Hassenuah]] was second over the city. ^9

Of the priests:  [[people/Jedaiah_5|Jedaiah]] the son of [[people/Joiarib_3|Joiarib]], [[people/Jachin_4|Jachin]], ^10

[[people/Seraiah_8|Seraiah]] the son of [[people/Hilkiah_6|Hilkiah]], the son of [[people/Meshullam_15|Meshullam]], the son of [[people/Zadok_6|Zadok]], the son of [[people/Meraioth_3|Meraioth]], the son of [[people/Ahitub_4|Ahitub]], the ruler of the house of [[people/YHVH|God]], ^11

and their brothers who did the work of the house, eight hundred twenty-two; and [[people/Adaiah_9|Adaiah]] the son of [[people/Jeroham_7|Jeroham]], the son of [[people/Pelaliah|Pelaliah]], the son of [[people/Amzi_2|Amzi]], the son of [[people/Zechariah_21|Zechariah]], the son of [[people/Pashhur|Pashhur]], the son of [[people/Malchijah_2|Malchijah]], ^12

and his brothers, chiefs of fathers' [houses], two hundred forty-two; and [[people/Amashsai|Amashsai]] the son of [[people/Azarel_4|Azarel]], the son of [[people/Ahzai|Ahzai]], the son of [[people/Meshillemith|Meshillemoth]], the son of [[people/Immer|Immer]], ^13

and their brothers, mighty men of valor, one hundred twenty-eight; and their overseer was [[people/Zabdiel_2|Zabdiel]], the son of [[people/Haggedolim|Haggedolim]]. ^14

Of the Levites:  [[people/Shemaiah_5|Shemaiah]] the son of [[people/Hasshub|Hasshub]], the son of [[people/Azrikam_3|Azrikam]], the son of [[people/Hashabiah_2|Hashabiah]], the son of [[people/Bunni_2|Bunni]]; ^15

and [[people/Shabbethai_2|Shabbethai]] and [[people/Jozabad_5|Jozabad]], of the chiefs of the Levites, who had the oversight of the outward business of the house of [[people/YHVH|God]]; ^16

and [[people/Mattaniah_9|Mattaniah]] the son of [[people/Mica_2|Mica]], the son of [[people/Zichri_5|Zabdi]], the son of [[people/Asaph_3|Asaph]], who was the chief to begin the thanksgiving in prayer, and [[people/Bakbukiah|Bakbukiah]], the second among his brothers; and [[people/Obadiah_5|Abda]] the son of [[people/Shemaiah_6|Shammua]], the son of [[people/Galal|Galal]], the son of [[people/Jeduthun|Jeduthun]]. ^17

All the Levites in the holy city were two hundred eighty-four. ^18

Moreover the porters, [[people/Akkub_2|Akkub]], [[people/Talmon|Talmon]], and their brothers, who kept watch at the gates, were one hundred seventy-two. ^19

The residue of Israel, of the priests, the Levites, were in all the cities of Judah, everyone in his inheritance. ^20

But the Nethinim lived in Ophel:  and [[people/Ziha|Ziha]] and [[people/Gishpa|Gishpa]] were over the Nethinim. ^21

The overseer also of the Levites at Jerusalem was [[people/Uzzi_5|Uzzi]] the son of [[people/Bani_9|Bani]], the son of [[people/Hashabiah_7|Hashabiah]], the son of [[people/Mattaniah_9|Mattaniah]], the son of [[people/Mica_2|Mica]], of the sons of [[people/Asaph_3|Asaph]], the singers, over the business of the house of [[people/YHVH|God]]. ^22

For there was a commandment from the king concerning them, and a settled provision for the singers, as every day required. ^23

[[people/Pethahiah_4|Pethahiah]] the son of [[people/Meshezabel_2|Meshezabel]], of the children of [[people/Zerah_3|Zerah]] the son of [[people/Judah|Judah]], was at the king's hand in all matters concerning the people. ^24

As for the villages, with their fields, some of the children of [[people/Judah|Judah]] lived in Kiriath Arba and the towns of it, and in Dibon and the towns of it, and in Jekabzeel and the villages of it, ^25

and in Jeshua, and in Moladah, and Beth Pelet, ^26

and in Hazar Shual, and in Beersheba and the towns of it, ^27

and in Ziklag, and in Meconah and in the towns of it, ^28

and in En Rimmon, and in Zorah, and in Jarmuth, ^29

Zanoah, Adullam, and their villages, Lachish and the fields of it, Azekah and the towns of it.  So they encamped from Beersheba to the valley of Hinnom. ^30

The children of [[people/Benjamin|Benjamin]] also [lived] from Geba [onward], at Michmash and Aija, and at Bethel and the towns of it, ^31

at Anathoth, Nob, Ananiah, ^32

Hazor, Ramah, Gittaim, ^33

Hadid, Zeboim, Neballat, ^34

Lod, and Ono, the valley of craftsmen. ^35

Of the Levites, certain divisions in Judah [were joined] to Benjamin. ^36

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