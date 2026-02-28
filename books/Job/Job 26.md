---
type: chapter
book: Job 
book_id: 18 
chapter: 26
verses: 14
---
# Job 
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
## Chapter 26
Then Job answered, ^1

"How have you helped him who is without power!  How have you saved the arm that has no strength! ^2

How have you counseled him who has no wisdom, and plentifully declared sound knowledge! ^3

To whom have you uttered words?  Whose spirit came forth from you? ^4

"Those who are deceased tremble, those beneath the waters and all that live in them. ^5

Sheol{Sheol is the lower world or the grave.} is naked before God, and Abaddon{Abaddon means Destroyer.} has no covering. ^6

He stretches out the north over empty space, and hangs the earth on nothing. ^7

He binds up the waters in his thick clouds, and the cloud is not burst under them. ^8

He encloses the face of his throne, and spreads his cloud on it. ^9

He has described a boundary on the surface of the waters, and to the confines of light and darkness. ^10

The pillars of heaven tremble and are astonished at his rebuke. ^11

He stirs up the sea with his power, and by his understanding he strikes through Rahab. ^12

By his Spirit the heavens are garnished.  His hand has pierced the swift serpent. ^13

Behold, these are but the outskirts of his ways. How small a whisper do we hear of him!  But the thunder of his power who can understand?" ^14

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