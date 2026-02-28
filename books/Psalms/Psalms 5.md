---
type: chapter
book: Psalms 
book_id: 19 
chapter: 5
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
## Chapter 5
<<For the Chief Musician, with the flutes.  A Psalm by David.>> Give ear to my words, Yahweh.  Consider my meditation. ^1

Listen to the voice of my cry, my [[people/YHVH|King]] and my [[people/YHVH|God]]; for to you do I pray. ^2

Yahweh, in the morning you shall hear my voice.  In the morning I will lay my requests before you, and will watch expectantly. ^3

For you are not a [[people/YHVH|God]] who has pleasure in wickedness. Evil can't live with you. ^4

The arrogant shall not stand in your sight.  You hate all workers of iniquity. ^5

You will destroy those who speak lies.  Yahweh abhors the blood-thirsty and deceitful man. ^6

But as for me, in the abundance of your loving kindness I will come into your house.  I will bow toward your holy temple in reverence of you. ^7

Lead me, Yahweh, in your righteousness because of my enemies. Make your way straight before my face. ^8

For there is no faithfulness in their mouth. Their heart is destruction.  Their throat is an open tomb. They flatter with their tongue. ^9

Hold them guilty, [[people/YHVH|God]].  Let them fall by their own counsels; Thrust them out in the multitude of their transgressions, for they have rebelled against you. ^10

But let all those who take refuge in you rejoice, Let them always shout for joy, because you defend them. Let them also who love your name be joyful in you. ^11

For you will bless the righteous.  Yahweh, you will surround him with favor as with a shield. ^12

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