---
type: chapter
book: Psalms 
book_id: 19 
chapter: 3
verses: 8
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
## Chapter 3
<<A Psalm by David, when he fled from Absalom his son.>> Yahweh, how my adversaries have increased!  Many are those who rise up against me. ^1

Many there are who say of my soul, "There is no help for him in [[people/YHVH|God]]."  Selah. ^2

But you, Yahweh, are a shield around me, my glory, and the one who lifts up my head. ^3

I cry to Yahweh with my voice, and he answers me out of his holy hill.  Selah. ^4

I laid myself down and slept.  I awakened; for Yahweh sustains me. ^5

I will not be afraid of tens of thousands of people who have set themselves against me on every side. ^6

Arise, Yahweh!  Save me, my [[people/YHVH|God]]!  For you have struck all of my enemies on the cheek bone.  You have broken the teeth of the wicked. ^7

Salvation belongs to Yahweh.  Your blessing be on your people.  Selah. ^8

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