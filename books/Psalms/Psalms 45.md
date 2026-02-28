---
type: chapter
book: Psalms 
book_id: 19 
chapter: 45
verses: 17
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
## Chapter 45
<<For the Chief Musician.  Set to "The Lilies."  A contemplation by the sons of Korah.  A wedding song.>> My heart overflows with a noble theme.  I recite my verses for the king. My tongue is like the pen of a skillful writer. ^1

You are the most excellent of the sons of men.  Grace has anointed your lips, therefore [[people/YHVH|God]] has blessed you forever. ^2

Gird your sword on your thigh, mighty one:  your splendor and your majesty. ^3

In your majesty ride on victoriously on behalf of truth, humility, and righteousness.  Let your right hand display awesome deeds. ^4

Your arrows are sharp.  The nations fall under you, with arrows in the heart of the king's enemies. ^5

Your throne, [[people/YHVH|God]], is forever and ever.  A scepter of equity is the scepter of your kingdom. ^6

You have loved righteousness, and hated wickedness. Therefore [[people/YHVH|God]], your God, has anointed you with the oil of gladness above your fellows. ^7

All your garments smell like myrrh, aloes, and cassia. Out of ivory palaces stringed instruments have made you glad. ^8

Kings' daughters are among your honorable women. At your right hand the queen stands in gold of Ophir. ^9

Listen, daughter, consider, and turn your ear.  Forget your own people, and also your father's house. ^10

So the king will desire your beauty, honor him, for he is your lord. ^11

The daughter of Tyre comes with a gift.  The rich among the people entreat your favor. ^12

The princess inside is all glorious.  Her clothing is interwoven with gold. ^13

She shall be led to the king in embroidered work.  The virgins, her companions who follow her, shall be brought to you. ^14

With gladness and rejoicing they shall be led.  They shall enter into the king's palace. ^15

Your sons will take the place of your fathers.  You shall make them princes in all the earth. ^16

I will make your name to be remembered in all generations. Therefore the peoples shall give you thanks forever and ever. {} ^17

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