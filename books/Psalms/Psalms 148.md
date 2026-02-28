---
type: chapter
book: Psalms 
book_id: 19 
chapter: 148
verses: 14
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
## Chapter 148
Praise Yah!  Praise Yahweh from the heavens!  Praise him in the heights! ^1

Praise him, all his angels!  Praise him, all his army! ^2

Praise him, sun and moon!  Praise him, all you shining stars! ^3

Praise him, you heavens of heavens, You waters that are above the heavens. ^4

Let them praise the name of Yahweh, For he commanded, and they were created. ^5

He has also established them forever and ever.  He has made a decree which will not pass away. ^6

Praise Yahweh from the earth, you great sea creatures, and all depths! ^7

Lightning and hail, snow and clouds; stormy wind, fulfilling his word; ^8

mountains and all hills; fruit trees and all cedars; ^9

wild animals and all livestock; small creatures and flying birds; ^10

kings of the earth and all peoples; princes and all judges of the earth; ^11

both young men and maidens; old men and children: ^12

let them praise the name of Yahweh, for his name alone is exalted. His glory is above the earth and the heavens. ^13

He has lifted up the horn of his people, the praise of all his saints; even of the children of [[people/Jacob|Israel]], a people near to him.  Praise Yah! ^14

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