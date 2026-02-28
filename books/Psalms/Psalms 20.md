---
type: chapter
book: Psalms 
book_id: 19 
chapter: 20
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
## Chapter 20
<<For the Chief Musician.  A Psalm by David.>> May Yahweh answer you in the day of trouble.  May the name of the [[people/YHVH|God of Jacob]] set you up on high, ^1

send you help from the sanctuary, grant you support from Zion, ^2

remember all your offerings, and accept your burnt sacrifice.  Selah. ^3

May He grant you your heart's desire, and fulfill all your counsel. ^4

We will triumph in your salvation.  In the name of our [[people/YHVH|God]], we will set up our banners.  May Yahweh grant all your requests. ^5

Now I know that Yahweh saves his anointed.  He will answer him from his holy heaven, with the saving strength of his right hand. ^6

Some trust in chariots, and some in horses, but we trust the name of Yahweh our God. ^7

They are bowed down and fallen, but we rise up, and stand upright. ^8

Save, Yahweh!  Let the [[people/YHVH|King]] answer us when we call! ^9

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