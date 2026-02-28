---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 10
verses: 39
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
## Chapter 10
Now those who sealed were:  [[people/Nehemiah|Nehemiah]] the governor, the son of [[people/Hacaliah|Hacaliah]], and [[people/Zedekiah_3|Zedekiah]], ^1

[[people/Seraiah_7|Seraiah]], [[people/Azariah_15|Azariah]], [[people/Jeremiah_7|Jeremiah]], ^2

[[people/Pashhur|Pashhur]], [[people/Amariah_6|Amariah]], [[people/Malchijah_2|Malchijah]], ^3

[[people/Hattush_3|Hattush]], [[people/Shebaniah_3|Shebaniah]], [[people/Malluch_4|Malluch]], ^4

[[people/Harim_3|Harim]], [[people/Meremoth|Meremoth]], [[people/Obadiah_10|Obadiah]], ^5

[[people/Daniel|Daniel]], [[people/Ginnethon|Ginnethon]], [[people/Baruch_2|Baruch]], ^6

[[people/Meshullam_13|Meshullam]], [[people/Abijah_6|Abijah]], [[people/Mijamin_3|Mijamin]], ^7

[[people/Maaziah_2|Maaziah]], [[people/Bilgai|Bilgai]], [[people/Shemaiah_19|Shemaiah]]; these were the priests. ^8

The Levites:  namely, [[people/Jeshua_8|Jeshua]] the son of [[people/Azaniah|Azaniah]], [[people/Binnui_4|Binnui]] of the sons of [[people/Henadad_2|Henadad]], [[people/Kadmiel_2|Kadmiel]]; ^9

and their brothers, [[people/Shebaniah_4|Shebaniah]], [[people/Hodiah_2|Hodiah]], [[people/Kelita|Kelita]], [[people/Pelaiah_2|Pelaiah]], [[people/Hanan_6|Hanan]], ^10

[[people/Mica_2|Mica]], [[people/Rehob_2|Rehob]], [[people/Hashabiah_4|Hashabiah]], ^11

[[people/Zaccur_6|Zaccur]], [[people/Sherebiah_2|Sherebiah]], [[people/Shebaniah_2|Shebaniah]], ^12

[[people/Hodiah_3|Hodiah]], [[people/Bani_7|Bani]], [[people/Beninu|Beninu]]. ^13

The chiefs of the people:  [[people/Parosh_2|Parosh]], Pahathmoab, [[people/Elam_4|Elam]], [[people/Zattu|Zattu]], [[people/Bani_6|Bani]], ^14

[[people/Bunni|Bunni]], [[people/Azgad|Azgad]], [[people/Bebai|Bebai]], ^15

[[people/Adonijah_3|Adonijah]], [[people/Bigvai|Bigvai]], [[people/Adin|Adin]], ^16

[[people/Ater|Ater]], [[people/Hezekiah_2|Hezekiah]], [[people/Azzur|Azzur]], ^17

[[people/Hodiah_4|Hodiah]], [[people/Hashum_2|Hashum]], [[people/Bezai|Bezai]], ^18

[[people/Hariph|Hariph]], [[people/Anathoth_2|Anathoth]], Nobai, ^19

[[people/Magpiash|Magpiash]], [[people/Meshullam_13|Meshullam]], [[people/Hezir_2|Hezir]], ^20

[[people/Meshezabel|Meshezabel]], [[people/Zadok_4|Zadok]], [[people/Jaddua|Jaddua]], ^21

[[people/Pelatiah_3|Pelatiah]], [[people/Hanan_5|Hanan]], [[people/Anaiah_2|Anaiah]], ^22

[[people/Hoshea_3|Hoshea]], [[people/Hananiah_7|Hananiah]], [[people/Hasshub_3|Hasshub]], ^23

[[people/Hallohesh|Hallohesh]], [[people/Pilha|Pilha]], [[people/Shobek|Shobek]], ^24

[[people/Rehum_3|Rehum]], [[people/Hashabnah|Hashabnah]], [[people/Maaseiah_10|Maaseiah]], ^25

and [[people/Ahiah|Ahiah]], [[people/Hanan_6|Hanan]], [[people/Anan|Anan]], ^26

[[people/Malluch_2|Malluch]], [[people/Harim_2|Harim]], [[people/Baanah_3|Baanah]]. ^27

The rest of the people, the priests, the Levites, the porters, the singers, the Nethinim, and all those who had separated themselves from the peoples of the lands to the law of [[people/YHVH|God]], their wives, their sons, and their daughters, everyone who had knowledge, and understanding; ^28

They joined with their brothers, their nobles, and entered into a curse, and into an oath, to walk in [[people/YHVH|God]]'s law, which was given by [[people/Moses|Moses]] [[people/Moses|the servant of God]], and to observe and do all the commandments of Yahweh our Lord, and his ordinances and his statutes; ^29

and that we would not give our daughters to the peoples of the land, nor take their daughters for our sons; ^30

and if the peoples of the land bring wares or any grain on the Sabbath day to sell, that we would not buy of them on the Sabbath, or on a holy day; and that we would forego the seventh year, and the exaction of every debt. ^31

Also we made ordinances for us, to charge ourselves yearly with the third part of a shekel for the service of the house of our [[people/YHVH|God]]; ^32

for the show bread, and for the continual meal offering, and for the continual burnt offering, for the Sabbaths, for the new moons, for the set feasts, and for the holy things, and for the sin offerings to make atonement for Israel, and for all the work of the house of our [[people/YHVH|God]]. ^33

We cast lots, the priests, the Levites, and the people, for the wood offering, to bring it into the house of our [[people/YHVH|God]], according to our fathers' houses, at times appointed, year by year, to burn on the altar of Yahweh our God, as it is written in the law; ^34

and to bring the first fruits of our ground, and the first fruits of all fruit of all manner of trees, year by year, to the house of Yahweh; ^35

also the firstborn of our sons, and of our livestock, as it is written in the law, and the firstborn of our herds and of our flocks, to bring to the house of our [[people/YHVH|God]], to the priests who minister in the house of our God; ^36

and that we should bring the first fruits of our dough, and our wave offerings, and the fruit of all manner of trees, the new wine and the oil, to the priests, to the chambers of the house of our [[people/YHVH|God]]; and the tithes of our ground to the Levites; for they, the Levites, take the tithes in all the cities of our tillage. ^37

The priest the son of [[people/Aaron|Aaron]] shall be with the Levites, when the Levites take tithes:  and the Levites shall bring up the tithe of the tithes to the house of our [[people/YHVH|God]], to the chambers, into the treasure house. ^38

For the children of [[people/Jacob|Israel]] and the children of [[people/Levi|Levi]] shall bring the wave offering of the grain, of the new wine, and of the oil, to the chambers, where are the vessels of the sanctuary, and the priests who minister, and the porters, and the singers: and we will not forsake the house of our [[people/YHVH|God]]. ^39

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