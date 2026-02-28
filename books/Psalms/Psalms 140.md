---
type: chapter
book: Psalms 
book_id: 19 
chapter: 140
verses: 13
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
## Chapter 140
<<For the Chief Musician.  A Psalm by David.>> Deliver me, Yahweh, from the evil man.  Preserve me from the violent man; ^1

those who devise mischief in their hearts.  They continually gather themselves together for war. ^2

They have sharpened their tongues like a serpent. Viper's poison is under their lips.  Selah. ^3

Yahweh, keep me from the hands of the wicked.  Preserve me from the violent men who have determined to trip my feet. ^4

The proud have hidden a snare for me, they have spread the cords of a net by the path.  They have set traps for me.  Selah. ^5

I said to Yahweh, "You are my [[people/YHVH|God]]."  Listen to the cry of my petitions, Yahweh. ^6

Yahweh, the [[people/YHVH|Lord]], the strength of my salvation, you have covered my head in the day of battle. ^7

Yahweh, don't grant the desires of the wicked.  Don't let their evil plans succeed, or they will become proud.  Selah. ^8

As for the head of those who surround me, let the mischief of their own lips cover them. ^9

Let burning coals fall on them.  Let them be thrown into the fire, into miry pits, from where they never rise. ^10

An evil speaker won't be established in the earth. Evil will hunt the violent man to overthrow him. ^11

I know that Yahweh will maintain the cause of the afflicted, and justice for the needy. ^12

Surely the righteous will give thanks to your name. The upright will dwell in your presence. ^13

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