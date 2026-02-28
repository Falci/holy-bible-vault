---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 34
verses: 12
---
# Deuteronomy 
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
## Chapter 34
[[people/Moses|Moses]] went up from the plains of Moab to Mount Nebo, to the top of Pisgah, that is over against Jericho. Yahweh showed him all the land of Gilead, to Dan, ^1

and all Naphtali, and the land of Ephraim and Manasseh, and all the land of Judah, to the hinder sea, ^2

and the South, and the Plain of the valley of Jericho the city of palm trees, to Zoar. ^3

Yahweh said to him, This is the land which I swore to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]], saying, I will give it to your seed: I have caused you to see it with your eyes, but you shall not go over there. ^4

So [[people/Moses|Moses]] the servant of Yahweh died there in the land of Moab, according to the word of Yahweh. ^5

He buried him in the valley in the land of Moab over against Beth Peor:  but no man knows of his tomb to this day. ^6

[[people/Moses|Moses]] was one hundred twenty years old when he died: his eye was not dim, nor his natural force abated. ^7

The children of [[people/Jacob|Israel]] wept for [[people/Moses|Moses]] in the plains of Moab thirty days:  so the days of weeping in the mourning for Moses were ended. ^8

[[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] was full of the spirit of wisdom; for [[people/Moses|Moses]] had laid his hands on him:  and the children of [[people/Jacob|Israel]] listened to him, and did as Yahweh commanded Moses. ^9

There has not arisen a prophet since in Israel like [[people/Moses|Moses]], whom Yahweh knew face to face, ^10

in all the signs and the wonders, which Yahweh sent him to do in the land of Egypt, to [[people/Pharaoh_4|Pharaoh]], and to all his servants, and to all his land, ^11

and in all the mighty hand, and in all the great terror, which [[people/Moses|Moses]] worked in the sight of all Israel. ^12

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