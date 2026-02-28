---
type: chapter
book: Psalms 
book_id: 19 
chapter: 64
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
## Chapter 64
<<For the Chief Musician.  A Psalm by David.>> Hear my voice, [[people/YHVH|God]], in my complaint.  Preserve my life from fear of the enemy. ^1

Hide me from the conspiracy of the wicked, from the noisy crowd of the ones doing evil; ^2

who sharpen their tongue like a sword, and aim their arrows, deadly words, ^3

to shoot innocent men from ambushes.  They shoot at him suddenly and fearlessly. ^4

They encourage themselves in evil plans.  They talk about laying snares secretly.  They say, "Who will see them?" ^5

They plot injustice, saying, "We have made a perfect plan!" Surely man's mind and heart are cunning. ^6

But [[people/YHVH|God]] will shoot at them.  They will be suddenly struck down with an arrow. ^7

Their own tongues shall ruin them.  All who see them will shake their heads. ^8

All mankind shall be afraid.  They shall declare the work of [[people/YHVH|God]], and shall wisely ponder what he has done. ^9

The righteous shall be glad in Yahweh, and shall take refuge in him. All the upright in heart shall praise him! ^10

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