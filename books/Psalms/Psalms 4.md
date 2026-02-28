---
type: chapter
book: Psalms 
book_id: 19 
chapter: 4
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
## Chapter 4
<<For the Chief Musician; on stringed instruments.  A Psalm by David.>> Answer me when I call, [[people/YHVH|God]] of my righteousness. Give me relief from my distress.  Have mercy on me, and hear my prayer. ^1

You sons of men, how long shall my glory be turned into dishonor? Will you love vanity, and seek after falsehood?  Selah. ^2

But know that Yahweh has set apart for himself him who is godly: Yahweh will hear when I call to him. ^3

Stand in awe, and don't sin.  Search your own heart on your bed, and be still.  Selah. ^4

Offer the sacrifices of righteousness.  Put your trust in Yahweh. ^5

Many say, "Who will show us any good?"  Yahweh, let the light of your face shine on us. ^6

You have put gladness in my heart, more than when their grain and their new wine are increased. ^7

In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety. ^8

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