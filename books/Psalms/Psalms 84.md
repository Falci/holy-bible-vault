---
type: chapter
book: Psalms 
book_id: 19 
chapter: 84
verses: 12
---
# Psalms 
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
## Chapter 84
<<For the Chief Musician.  On an instrument of Gath. A Psalm by the sons of Korah.>> How lovely are your dwellings, Yahweh of Armies! ^1

My soul longs, and even faints for the courts of Yahweh. My heart and my flesh cry out for the living God. ^2

Yes, the sparrow has found a home, and the swallow a nest for herself, where she may have her young, near your altars, Yahweh of Armies, my King, and my God. ^3

Blessed are those who dwell in your house.  They are always praising you.  Selah. ^4

Blessed are those whose strength is in you; who have set their hearts on a pilgrimage. ^5

Passing through the valley of Weeping, they make it a place of springs.  Yes, the autumn rain covers it with blessings. ^6

They go from strength to strength.  Everyone of them appears before [[people/YHVH|God]] in Zion. ^7

Yahweh, God of Armies, hear my prayer.  Listen, [[people/YHVH|God of Jacob]].  Selah. ^8

Behold, [[people/YHVH|God]] our shield, look at the face of your anointed. ^9

For a day in your courts is better than a thousand. I would rather be a doorkeeper in the house of my [[people/YHVH|God]], than to dwell in the tents of wickedness. ^10

For Yahweh God is a sun and a shield.  Yahweh will give grace and glory.  He withholds no good thing from those who walk blamelessly. ^11

Yahweh of Armies, blessed is the man who trusts in you. ^12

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