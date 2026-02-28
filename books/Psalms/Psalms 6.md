---
type: chapter
book: Psalms 
book_id: 19 
chapter: 6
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
## Chapter 6
<<For the Chief Musician; on stringed instruments, upon the eight-stringed lyre.  A Psalm by David.>> Yahweh, don't rebuke me in your anger, neither discipline me in your wrath. ^1

Have mercy on me, Yahweh, for I am faint.  Yahweh, heal me, for my bones are troubled. ^2

My soul is also in great anguish.  But you, Yahweh--how long? ^3

Return, Yahweh.  Deliver my soul, and save me for your loving kindness' sake. ^4

For in death there is no memory of you.  In Sheol, who shall give you thanks? ^5

I am weary with my groaning.  Every night I flood my bed. I drench my couch with my tears. ^6

My eye wastes away because of grief.  It grows old because of all my adversaries. ^7

Depart from me, all you workers of iniquity, for Yahweh has heard the voice of my weeping. ^8

Yahweh has heard my supplication.  Yahweh accepts my prayer. ^9

May all my enemies be ashamed and dismayed.  They shall turn back, they shall be disgraced suddenly. ^10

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