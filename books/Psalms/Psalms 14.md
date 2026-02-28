---
type: chapter
book: Psalms 
book_id: 19 
chapter: 14
verses: 7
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
## Chapter 14
<<For the Chief Musician.  By David.>> The fool has said in his heart, "There is no [[people/YHVH|God]]."  They are corrupt. They have done abominable works.  There is none who does good. ^1

Yahweh looked down from heaven on the children of men, to see if there were any who did understand, who did seek after [[people/YHVH|God]]. ^2

They have all gone aside.  They have together become corrupt. There is none who does good, no, not one. ^3

Have all the workers of iniquity no knowledge, who eat up my people as they eat bread, and don't call on Yahweh? ^4

There they were in great fear, for [[people/YHVH|God]] is in the generation of the righteous. ^5

You frustrate the plan of the poor, because Yahweh is his refuge. ^6

Oh that the salvation of [[people/Jacob|Israel]] would come out of Zion!  When Yahweh restores the fortunes of his people, then [[people/Jacob|Jacob]] shall rejoice, and Israel shall be glad. ^7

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