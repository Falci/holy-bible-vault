---
type: chapter
book: Psalms 
book_id: 19 
chapter: 54
verses: 7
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
## Chapter 54
<<For the Chief Musician.  On stringed instruments.  A contemplation by David, when the Ziphites came and said to Saul, "Isn't David hiding himself among us?">> Save me, [[people/YHVH|God]], by your name. Vindicate me in your might. ^1

Hear my prayer, [[people/YHVH|God]].  Listen to the words of my mouth. ^2

For strangers have risen up against me.  Violent men have sought after my soul.  They haven't set [[people/YHVH|God]] before them.  Selah. ^3

Behold, [[people/YHVH|God]] is my helper.  The [[people/YHVH|Lord]] is the one who sustains my soul. ^4

He will repay the evil to my enemies.  Destroy them in your truth. ^5

With a free will offering, I will sacrifice to you. I will give thanks to your name, Yahweh, for it is good. ^6

For he has delivered me out of all trouble.  My eye has seen triumph over my enemies. ^7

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