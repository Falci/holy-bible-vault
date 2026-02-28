---
type: chapter
book: Psalms 
book_id: 19 
chapter: 143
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
## Chapter 143
<<A Psalm by David.>> Hear my prayer, Yahweh.  Listen to my petitions.  In your faithfulness and righteousness, relieve me. ^1

Don't enter into judgment with your servant, for in your sight no man living is righteous. ^2

For the enemy pursues my soul.  He has struck my life down to the ground.  He has made me live in dark places, as those who have been long dead. ^3

Therefore my spirit is overwhelmed within me.  My heart within me is desolate. ^4

I remember the days of old.  I meditate on all your doings. I contemplate the work of your hands. ^5

I spread forth my hands to you.  My soul thirsts for you, like a parched land.  Selah. ^6

Hurry to answer me, Yahweh.  My spirit fails.  Don't hide your face from me, so that I don't become like those who go down into the pit. ^7

Cause me to hear your loving kindness in the morning, for I trust in you.  Cause me to know the way in which I should walk, for I lift up my soul to you. ^8

Deliver me, Yahweh, from my enemies.  I flee to you to hide me. ^9

Teach me to do your will, for you are my [[people/YHVH|God]].  Your Spirit is good. Lead me in the land of uprightness. ^10

Revive me, Yahweh, for your name's sake.  In your righteousness, bring my soul out of trouble. ^11

In your loving kindness, cut off my enemies, and destroy all those who afflict my soul, For I am your servant. ^12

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