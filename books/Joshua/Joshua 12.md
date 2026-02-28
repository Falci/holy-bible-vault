---
type: chapter
book: Joshua 
book_id: 6 
chapter: 12
verses: 24
---
# Joshua 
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
## Chapter 12
Now these are the kings of the land, whom the children of Israel struck, and possessed their land beyond the Jordan toward the sunrise, from the valley of the Arnon to Mount Hermon, and all the Arabah eastward: ^1

[[people/Sihon|Sihon]] king of the Amorites, who lived in Heshbon, and ruled from Aroer, which is on the edge of the valley of the Arnon, and [the city that is in] the middle of the valley, and half Gilead, even to the river Jabbok, the border of the children of Ammon; ^2

and the Arabah to the sea of Chinneroth, eastward, and to the sea of the Arabah, even the Salt Sea, eastward, the way to Beth Jeshimoth; and on the south, under the slopes of Pisgah: ^3

and the border of [[people/Og|Og]] king of Bashan, of the remnant of the Rephaim, who lived at Ashtaroth and at Edrei, ^4

and ruled in Mount Hermon, and in Salecah, and in all Bashan, to the border of the Geshurites and the Maacathites, and half Gilead, the border of [[people/Sihon|Sihon]] king of Heshbon. ^5

[[people/Moses|Moses]] the servant of Yahweh and the children of [[people/Jacob|Israel]] struck them: and Moses the servant of Yahweh gave it for a possession to the Reubenites, and the Gadites, and the half-tribe of [[people/Manasseh|Manasseh]]. ^6

These are the kings of the land whom [[people/Joshua|Joshua]] and the children of [[people/Jacob|Israel]] struck beyond the Jordan westward, from Baal Gad in the valley of Lebanon even to Mount Halak, that goes up to Seir; and Joshua gave it to the tribes of Israel for a possession according to their divisions; ^7

in the hill country, and in the lowland, and in the Arabah, and in the slopes, and in the wilderness, and in the South; the Hittite, the Amorite, and the Canaanite, the Perizzite, the Hivite, and the Jebusite: ^8

the king of Jericho, one; the king of Ai, which is beside Bethel, one; ^9

the king of Jerusalem, one; the king of Hebron, one; ^10

the king of Jarmuth, one; the king of Lachish, one; ^11

the king of Eglon, one; the king of Gezer, one; ^12

the king of Debir, one; the king of Geder, one; ^13

the king of Hormah, one; the king of Arad, one; ^14

the king of Libnah, one; the king of Adullam, one; ^15

the king of Makkedah, one; the king of Bethel, one; ^16

the king of Tappuah, one; the king of Hepher, one; ^17

the king of Aphek, one; the king of Lassharon, one; ^18

the king of Madon, one; the king of Hazor, one; ^19

the king of Shimron Meron, one; the king of Achshaph, one; ^20

the king of Taanach, one; the king of Megiddo, one; ^21

the king of Kedesh, one; the king of Jokneam in Carmel, one; ^22

the king of Dor in the height of Dor, one; the king of Goiim in Gilgal, one; ^23

the king of Tirzah, one:  all the kings thirty-one. ^24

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