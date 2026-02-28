---
type: chapter
book: Psalms 
book_id: 19 
chapter: 19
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
## Chapter 19
<<For the Chief Musician.  A Psalm by David.>> The heavens declare the glory of [[people/YHVH|God]].  The expanse shows his handiwork. ^1

Day after day they pour forth speech, and night after night they display knowledge. ^2

There is no speech nor language, where their voice is not heard. ^3

Their voice has gone out through all the earth, their words to the end of the world.  In them he has set a tent for the sun, ^4

which is as a bridegroom coming out of his chamber, like a strong man rejoicing to run his course. ^5

His going forth is from the end of the heavens, his circuit to its ends; There is nothing hidden from its heat. ^6

Yahweh's law is perfect, restoring the soul.  Yahweh's testimony is sure, making wise the simple. ^7

Yahweh's precepts are right, rejoicing the heart. Yahweh's commandment is pure, enlightening the eyes. ^8

The fear of Yahweh is clean, enduring forever. Yahweh's ordinances are true, and righteous altogether. ^9

More to be desired are they than gold, yes, than much fine gold; sweeter also than honey and the extract of the honeycomb. ^10

Moreover by them is your servant warned.  In keeping them there is great reward. ^11

Who can discern his errors?  Forgive me from hidden errors. ^12

Keep back your servant also from presumptuous sins. Let them not have dominion over me.  Then I will be upright. I will be blameless and innocent of great transgression. ^13

Let the words of my mouth and the meditation of my heart be acceptable in your sight, Yahweh, my rock, and my redeemer. ^14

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