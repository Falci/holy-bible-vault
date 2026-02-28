---
type: chapter
book: Psalms 
book_id: 19 
chapter: 98
verses: 9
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
## Chapter 98
<<A Psalm.>> Sing to Yahweh a new song, for he has done marvelous things!  His right hand, and his holy arm, have worked salvation for him. ^1

Yahweh has made known his salvation.  He has openly shown his righteousness in the sight of the nations. ^2

He has remembered his loving kindness and his faithfulness toward the house of Israel.  All the ends of the earth have seen the salvation of our [[people/YHVH|God]]. ^3

Make a joyful noise to Yahweh, all the earth!  Burst out and sing for joy, yes, sing praises! ^4

Sing praises to Yahweh with the harp, with the harp and the voice of melody. ^5

With trumpets and sound of the ram's horn, make a joyful noise before the [[people/YHVH|King]], Yahweh. ^6

Let the sea roar with its fullness; the world, and those who dwell therein. ^7

Let the rivers clap their hands.  Let the mountains sing for joy together. ^8

Let them sing before Yahweh, for he comes to judge the earth. He will judge the world with righteousness, and the peoples with equity. ^9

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