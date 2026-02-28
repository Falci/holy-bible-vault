---
type: chapter
book: Psalms 
book_id: 19 
chapter: 112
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
## Chapter 112
Praise Yah!{Psalm 112 is an acrostic poem, with each verse after the initial "Praise Yah!" starting with a letter of the alphabet (ordered from Alef to Tav).} Blessed is the man who fears Yahweh, who delights greatly in his commandments. ^1

His seed will be mighty in the land.  The generation of the upright will be blessed. ^2

Wealth and riches are in his house.  His righteousness endures forever. ^3

Light dawns in the darkness for the upright, gracious, merciful, and righteous. ^4

It is well with the man who deals graciously and lends. He will maintain his cause in judgment. ^5

For he will never be shaken.  The righteous will be remembered forever. ^6

He will not be afraid of evil news.  His heart is steadfast, trusting in Yahweh. ^7

His heart is established.  He will not be afraid in the end when he sees his adversaries. ^8

He has dispersed, he has given to the poor.  His righteousness endures forever.  His horn will be exalted with honor. ^9

The wicked will see it, and be grieved.  He shall gnash with his teeth, and melt away.  The desire of the wicked will perish. ^10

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