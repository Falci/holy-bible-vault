---
type: chapter
book: Job 
book_id: 18 
chapter: 17
verses: 16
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
## Chapter 17
"My spirit is consumed.  My days are extinct, And the grave is ready for me. ^1

Surely there are mockers with me.  My eye dwells on their provocation. ^2

"Now give a pledge, be collateral for me with yourself. Who is there who will strike hands with me? ^3

For you have hidden their heart from understanding, Therefore shall you not exalt them. ^4

He who denounces his friends for a prey, Even the eyes of his children shall fail. ^5

"But he has made me a byword of the people.  They spit in my face. ^6

My eye also is dim by reason of sorrow.  All my members are as a shadow. ^7

Upright men shall be astonished at this.  The innocent shall stir up himself against the godless. ^8

Yet shall the righteous hold on his way.  He who has clean hands shall grow stronger and stronger. ^9

But as for you all, come on now again; I shall not find a wise man among you. ^10

My days are past, my plans are broken off, as are the thoughts of my heart. ^11

They change the night into day, saying 'The light is near' in the presence of darkness. ^12

If I look for Sheol as my house, if I have spread my couch in the darkness, ^13

If I have said to corruption, 'You are my father;' to the worm, 'My mother,' and 'my sister;' ^14

where then is my hope? as for my hope, who shall see it? ^15

Shall it go down with me to the gates of Sheol, or descend together into the dust?" ^16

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