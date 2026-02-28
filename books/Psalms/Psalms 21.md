---
type: chapter
book: Psalms 
book_id: 19 
chapter: 21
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
## Chapter 21
<<For the Chief Musician.  A Psalm by David.>> The king rejoices in your strength, Yahweh!  How greatly he rejoices in your salvation! ^1

You have given him his heart's desire, and have not withheld the request of his lips.  Selah. ^2

For you meet him with the blessings of goodness. You set a crown of fine gold on his head. ^3

He asked life of you, you gave it to him, even length of days forever and ever. ^4

His glory is great in your salvation.  You lay honor and majesty on him. ^5

For you make him most blessed forever.  You make him glad with joy in your presence. ^6

For the king trusts in Yahweh.  Through the loving kindness of [[people/YHVH|the Most High]], he shall not be moved. ^7

Your hand will find out all of your enemies.  Your right hand will find out those who hate you. ^8

You will make them as a fiery furnace in the time of your anger. Yahweh will swallow them up in his wrath.  The fire shall devour them. ^9

You will destroy their descendants from the earth, their posterity from among the children of men. ^10

For they intended evil against you.  They plotted evil against you which cannot succeed. ^11

For you will make them turn their back, when you aim drawn bows at their face. ^12

Be exalted, Yahweh, in your strength, so we will sing and praise your power. ^13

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