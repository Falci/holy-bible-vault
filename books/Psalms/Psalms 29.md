---
type: chapter
book: Psalms 
book_id: 19 
chapter: 29
verses: 11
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
## Chapter 29
<<A Psalm by David.>> Ascribe to Yahweh, you sons of the mighty, ascribe to Yahweh glory and strength. ^1

Ascribe to Yahweh the glory due to his name.  Worship Yahweh in holy array. ^2

Yahweh's voice is on the waters.  The [[people/YHVH|God]] of glory thunders, even Yahweh on many waters. ^3

Yahweh's voice is powerful.  Yahweh's voice is full of majesty. ^4

The voice of Yahweh breaks the cedars.  Yes, Yahweh breaks in pieces the cedars of Lebanon. ^5

He makes them also to skip like a calf; Lebanon and Sirion like a young, wild ox. ^6

Yahweh's voice strikes with flashes of lightning. ^7

Yahweh's voice shakes the wilderness.  Yahweh shakes the wilderness of Kadesh. ^8

Yahweh's voice makes the deer calve, and strips the forests bare. In his temple everything says, "Glory!" ^9

Yahweh sat enthroned at the Flood.  Yes, Yahweh sits as [[people/YHVH|King]] forever. ^10

Yahweh will give strength to his people.  Yahweh will bless his people with peace. ^11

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