---
type: chapter
book: Nahum 
book_id: 34 
chapter: 2
verses: 13
---
# Nahum 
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
## Chapter 2
He who dashes in pieces has come up against you. Keep the fortress!  Watch the way!  Strengthen your waist! Fortify your power mightily! ^1

For Yahweh restores the excellency of Jacob, as the excellency of Israel; for the destroyers have destroyed them, and ruined their vine branches. ^2

The shield of his mighty men is made red.  The valiant men are in scarlet.  The chariots flash with steel in the day of his preparation, and the pine spears are brandished. ^3

The chariots rage in the streets.  They rush back and forth in the broad ways.  Their appearance is like torches. They run like the lightnings. ^4

He summons his picked troops.  They stumble on their way. They dash to its wall, and the protective shield is put in place. ^5

The gates of the rivers are opened, and the palace is dissolved. ^6

It is decreed:  she is uncovered, she is carried away; and her handmaids moan as with the voice of doves, beating on their breasts. ^7

But Nineveh has been from of old like a pool of water, yet they flee away.  "Stop!  Stop!" they cry, but no one looks back. ^8

Take the spoil of silver.  Take the spoil of gold, for there is no end of the store, the glory of all goodly furniture. ^9

She is empty, void, and waste.  The heart melts, the knees knock together, their bodies and faces have grown pale. ^10

Where is the den of the lions, and the feeding place of the young lions, where the lion and the lioness walked, the lion's cubs, and no one made them afraid? ^11

The lion tore in pieces enough for his cubs, and strangled for his lionesses, and filled his caves with the kill, and his dens with prey. ^12

"Behold, I am against you," says Yahweh of Armies, "and I will burn her chariots in the smoke, and the sword will devour your young lions; and I will cut off your prey from the earth, and the voice of your messengers will no longer be heard." ^13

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