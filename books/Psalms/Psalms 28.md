---
type: chapter
book: Psalms 
book_id: 19 
chapter: 28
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
## Chapter 28
<<By David.>> To you, Yahweh, I call.  My rock, don't be deaf to me; lest, if you are silent to me, I would become like those who go down into the pit. ^1

Hear the voice of my petitions, when I cry to you, when I lift up my hands toward your Most Holy Place. ^2

Don't draw me away with the wicked, with the workers of iniquity who speak peace with their neighbors, but mischief is in their hearts. ^3

Give them according to their work, and according to the wickedness of their doings.  Give them according to the operation of their hands. Bring back on them what they deserve. ^4

Because they don't regard the works of Yahweh, nor the operation of his hands, he will break them down and not build them up. ^5

Blessed be Yahweh, because he has heard the voice of my petitions. ^6

Yahweh is my strength and my shield.  My heart has trusted in him, and I am helped.  Therefore my heart greatly rejoices. With my song I will thank him. ^7

Yahweh is their strength.  He is a stronghold of salvation to his anointed. ^8

Save your people, and bless your inheritance.  Be their shepherd also, and bear them up forever. ^9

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