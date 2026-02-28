---
type: chapter
book: Psalms 
book_id: 19 
chapter: 97
verses: 12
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
## Chapter 97
Yahweh reigns!  Let the earth rejoice!  Let the multitude of islands be glad! ^1

Clouds and darkness are around him.  Righteousness and justice are the foundation of his throne. ^2

A fire goes before him, and burns up his adversaries on every side. ^3

His lightning lights up the world.  The earth sees, and trembles. ^4

The mountains melt like wax at the presence of Yahweh, at the presence of the [[people/YHVH|Lord]] of the whole earth. ^5

The heavens declare his righteousness.  All the peoples have seen his glory. ^6

Let all them be shamed who serve engraved images, who boast in their idols.  Worship him, all you gods! ^7

Zion heard and was glad.  The daughters of Judah rejoiced, because of your judgments, Yahweh. ^8

For you, Yahweh, are most high above all the earth. You are exalted far above all gods. ^9

You who love Yahweh, hate evil.  He preserves the souls of his saints.  He delivers them out of the hand of the wicked. ^10

Light is sown for the righteous, and gladness for the upright in heart. ^11

Be glad in Yahweh, you righteous people!  Give thanks to his holy Name. ^12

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