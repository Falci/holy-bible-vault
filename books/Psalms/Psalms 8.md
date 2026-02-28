---
type: chapter
book: Psalms 
book_id: 19 
chapter: 8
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
## Chapter 8
<<For the Chief Musician; on an instrument of Gath. A Psalm by David.>> Yahweh, our [[people/YHVH|Lord]], how majestic is your name in all the earth, who has set your glory above the heavens! ^1

From the lips of babes and infants you have established strength, because of your adversaries, that you might silence the enemy and the avenger. ^2

When I consider your heavens, the work of your fingers, the moon and the stars, which you have ordained; ^3

what is man, that you think of him?  What is the son of man, that you care for him? ^4

For you have made him a little lower than [[people/YHVH|God]],{Hebrew: Elohim} and crowned him with glory and honor. ^5

You make him ruler over the works of your hands. You have put all things under his feet: ^6

All sheep and oxen, yes, and the animals of the field, ^7

The birds of the sky, the fish of the sea, and whatever passes through the paths of the seas. ^8

Yahweh, our [[people/YHVH|Lord]], how majestic is your name in all the earth! ^9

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