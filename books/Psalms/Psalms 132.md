---
type: chapter
book: Psalms 
book_id: 19 
chapter: 132
verses: 18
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
## Chapter 132
<<A Song of Ascents.>> Yahweh, remember [[people/David|David]] and all his affliction, ^1

how he swore to Yahweh, and vowed to the [[people/YHVH|Mighty One of Jacob]]: ^2

"Surely I will not come into the structure of my house, nor go up into my bed; ^3

I will not give sleep to my eyes, or slumber to my eyelids; ^4

until I find out a place for Yahweh, a dwelling for the [[people/YHVH|Mighty One of Jacob]]." ^5

Behold, we heard of it in Ephrathah.  We found it in the field of Jaar: ^6

"We will go into his dwelling place.  We will worship at his footstool. ^7

Arise, Yahweh, into your resting place; you, and the ark of your strength. ^8

Let your priest be clothed with righteousness.  Let your saints shout for joy!" ^9

For your servant David's sake, don't turn away the face of your anointed one. ^10

Yahweh has sworn to [[people/David|David]] in truth.  He will not turn from it: "I will set the fruit of your body on your throne. ^11

If your children will keep my covenant, my testimony that I will teach them, their children also will sit on your throne forevermore." ^12

For Yahweh has chosen Zion.  He has desired it for his habitation. ^13

"This is my resting place forever.  Here I will live, for I have desired it. ^14

I will abundantly bless her provision.  I will satisfy her poor with bread. ^15

Her priests I will also clothe with salvation.  Her saints will shout aloud for joy. ^16

There I will make the horn of [[people/David|David]] to bud.  I have ordained a lamp for my anointed. ^17

I will clothe his enemies with shame, but on himself, his crown will be resplendent." ^18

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