---
type: chapter
book: Psalms 
book_id: 19 
chapter: 99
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
## Chapter 99
Yahweh reigns!  Let the peoples tremble.  He sits enthroned among the cherubim.  Let the earth be moved. ^1

Yahweh is great in Zion.  He is high above all the peoples. ^2

Let them praise your great and awesome name.  He is Holy! ^3

The [[people/YHVH|King]]'s strength also loves justice.  You do establish equity. You execute justice and righteousness in Jacob. ^4

Exalt Yahweh our God.  Worship at his footstool. He is Holy! ^5

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] were among his priests, [[people/Samuel_2|Samuel]] among those who call on his name; they called on Yahweh, and he answered them. ^6

He spoke to them in the pillar of cloud.  They kept his testimonies, the statute that he gave them. ^7

You answered them, Yahweh our [[people/YHVH|God]].  You are a God who forgave them, although you took vengeance for their doings. ^8

Exalt Yahweh, our God.  Worship at his holy hill, for Yahweh, our God, is holy! ^9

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