---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 3
verses: 32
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
## Chapter 3
Then [[people/Eliashib_7|Eliashib]] the high priest rose up with his brothers the priests, and they built the sheep gate; they sanctified it, and set up the doors of it; even to the tower of Hammeah they sanctified it, to the tower of Hananel. ^1

Next to him built the men of Jericho.  Next to them built [[people/Zaccur_5|Zaccur]] the son of [[people/Imri_2|Imri]]. ^2

The fish gate did the sons of [[people/Hassenaah|Hassenaah]] build; they laid the beams of it, and set up the doors of it, the bolts of it, and the bars of it. ^3

Next to them repaired [[people/Meremoth|Meremoth]] the son of [[people/Uriah_2|Uriah]], the son of [[people/Hakkoz_2|Hakkoz]]. Next to them repaired [[people/Meshullam_11|Meshullam]] the son of [[people/Berechiah_5|Berechiah]], the son of [[people/Meshezabel|Meshezabel]].  Next to them repaired [[people/Zadok_4|Zadok]] the son of [[people/Baana_3|Baana]]. ^4

Next to them the Tekoites repaired; but their nobles didn't put their necks to the work of their lord. ^5

The old gate repaired [[people/Joiada|Joiada]] the son of [[people/Paseah_3|Paseah]] and [[people/Meshullam_12|Meshullam]] the son of [[people/Besodeiah|Besodeiah]]; they laid the beams of it, and set up the doors of it, and the bolts of it, and the bars of it. ^6

Next to them repaired [[people/Melatiah|Melatiah]] the Gibeonite, and [[people/Jadon|Jadon]] the Meronothite, the men of Gibeon, and of Mizpah, [that appertained] to the throne of the governor beyond the River. ^7

Next to him repaired [[people/Uzziel_6|Uzziel]] the son of [[people/Harhaiah|Harhaiah]], goldsmiths. Next to him repaired [[people/Hananiah_6|Hananiah]] one of the perfumers, and they fortified Jerusalem even to the broad wall. ^8

Next to them repaired [[people/Rephaiah_4|Rephaiah]] the son of [[people/Hur_3|Hur]], the ruler of half the district of Jerusalem. ^9

Next to them repaired [[people/Jedaiah_4|Jedaiah]] the son of [[people/Harumaph|Harumaph]], over against his house.  Next to him repaired [[people/Hattush_2|Hattush]] the son of [[people/Hashabneiah|Hashabneiah]]. ^10

[[people/Malchijah_7|Malchijah]] the son of [[people/Harim_4|Harim]], and [[people/Hasshub_2|Hasshub]] the son of Pahathmoab, repaired another portion, and the tower of the furnaces. ^11

Next to him repaired [[people/Shallum_11|Shallum]] the son of [[people/Hallohesh|Hallohesh]], the ruler of half the district of Jerusalem, he and his daughters. ^12

The valley gate repaired [[people/Hanun_2|Hanun]], and the inhabitants of Zanoah; they built it, and set up the doors of it, the bolts of it, and the bars of it, and one thousand cubits of the wall to the dung gate. ^13

The dung gate repaired [[people/Malchijah_8|Malchijah]] the son of [[people/Rechab_3|Rechab]], the ruler of the district of Beth Haccherem; he built it, and set up the doors of it, the bolts of it, and the bars of it. ^14

The spring gate repaired Shallun the son of Colhozeh, the ruler of the district of Mizpah; he built it, and covered it, and set up the doors of it, the bolts of it, and the bars of it, and the wall of the pool of Shelah by the king's garden, even to the stairs that go down from the city of [[people/David|David]]. ^15

After him repaired [[people/Nehemiah_2|Nehemiah]] the son of [[people/Azbuk|Azbuk]], the ruler of half the district of Beth Zur, to the place over against the tombs of [[people/David|David]], and to the pool that was made, and to the house of the mighty men. ^16

After him repaired the Levites, [[people/Rehum_3|Rehum]] the son of [[people/Bani_6|Bani]]. Next to him repaired [[people/Hashabiah_5|Hashabiah]], the ruler of half the district of Keilah, for his district. ^17

After him repaired their brothers, [[people/Bavvai|Bavvai]] the son of [[people/Henadad|Henadad]], the ruler of half the district of Keilah. ^18

Next to him repaired [[people/Ezer_5|Ezer]] the son of [[people/Jeshua_6|Jeshua]], the ruler of Mizpah, another portion, over against the ascent to the armory at the turning [of the wall]. ^19

After him [[people/Baruch|Baruch]] the son of [[people/Zabbai_2|Zabbai]] earnestly repaired another portion, from the turning [of the wall] to the door of the house of [[people/Eliashib_7|Eliashib]] the high priest. ^20

After him repaired [[people/Meremoth|Meremoth]] the son of [[people/Uriah_2|Uriah]] the son of [[people/Hakkoz_2|Hakkoz]] another portion, from the door of the house of [[people/Eliashib_7|Eliashib]] even to the end of the house of Eliashib. ^21

After him repaired the priests, the men of the Plain. ^22

After them repaired [[people/Benjamin_4|Benjamin]] and [[people/Hasshub_3|Hasshub]] over against their house. After them repaired [[people/Azariah_16|Azariah]] the son of [[people/Maaseiah_9|Maaseiah]] the son of [[people/Ananiah|Ananiah]] beside his own house. ^23

After him repaired [[people/Binnui_4|Binnui]] the son of [[people/Henadad_2|Henadad]] another portion, from the house of [[people/Azariah_16|Azariah]] to the turning [of the wall], and to the corner. ^24

[[people/Palal|Palal]] the son of [[people/Uzai|Uzai]] [repaired] over against the turning [of the wall], and the tower that stands out from the upper house of the king, which is by the court of the guard. After him [[people/Pedaiah_4|Pedaiah]] the son of [[people/Parosh_2|Parosh]] [repaired]. ^25

(Now the Nethinim lived in Ophel, to the place over against the water gate toward the east, and the tower that stands out.) ^26

After him the Tekoites repaired another portion, over against the great tower that stands out, and to the wall of Ophel. ^27

Above the horse gate repaired the priests, everyone over against his own house. ^28

After them repaired [[people/Zadok_5|Zadok]] the son of [[people/Immer_3|Immer]] over against his own house.  After him repaired [[people/Shemaiah_17|Shemaiah]] the son of [[people/Shecaniah_6|Shecaniah]], the keeper of the east gate. ^29

After him repaired [[people/Hananiah_7|Hananiah]] the son of [[people/Shelemiah_3|Shelemiah]], and [[people/Hanun_3|Hanun]] the sixth son of [[people/Zalaph|Zalaph]], another portion.  After him repaired [[people/Meshullam_11|Meshullam]] the son of [[people/Berechiah_5|Berechiah]] over against his chamber. ^30

After him repaired [[people/Malchijah_9|Malchijah]] one of the goldsmiths to the house of the Nethinim, and of the merchants, over against the gate of Hammiphkad, and to the ascent of the corner. ^31

Between the ascent of the corner and the sheep gate repaired the goldsmiths and the merchants. ^32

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