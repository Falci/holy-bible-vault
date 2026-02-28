---
type: chapter
book: Psalms 
book_id: 19 
chapter: 141
verses: 10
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
## Chapter 141
<<A Psalm by David.>> Yahweh, I have called on you. Come to me quickly!  Listen to my voice when I call to you. ^1

Let my prayer be set before you like incense; the lifting up of my hands like the evening sacrifice. ^2

Set a watch, Yahweh, before my mouth.  Keep the door of my lips. ^3

Don't incline my heart to any evil thing, to practice deeds of wickedness with men who work iniquity.  Don't let me eat of their delicacies. ^4

Let the righteous strike me, it is kindness; let him reprove me, it is like oil on the head; don't let my head refuse it; Yet my prayer is always against evil deeds. ^5

Their judges are thrown down by the sides of the rock. They will hear my words, for they are well spoken. ^6

"As when one plows and breaks up the earth, our bones are scattered at the mouth of Sheol." ^7

For my eyes are on you, Yahweh, the [[people/YHVH|Lord]].  In you, I take refuge. Don't leave my soul destitute. ^8

Keep me from the snare which they have laid for me, from the traps of the workers of iniquity. ^9

Let the wicked fall together into their own nets, while I pass by. ^10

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