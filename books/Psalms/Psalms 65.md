---
type: chapter
book: Psalms 
book_id: 19 
chapter: 65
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
## Chapter 65
<<For the Chief Musician.  A Psalm by David.  A song.>> Praise waits for you, [[people/YHVH|God]], in Zion.  To you shall vows be performed. ^1

You who hear prayer, to you all men will come. ^2

Sins overwhelmed me, but you atoned for our transgressions. ^3

Blessed is one whom you choose, and cause to come near, that he may live in your courts.  We will be filled with the goodness of your house, your holy temple. ^4

By awesome deeds of righteousness, you answer us, [[people/YHVH|God of our salvation]].  You who are the hope of all the ends of the earth, of those who are far away on the sea; ^5

Who by his power forms the mountains, having armed yourself with strength; ^6

who stills the roaring of the seas, the roaring of their waves, and the turmoil of the nations. ^7

They also who dwell in far-away places are afraid at your wonders. You call the morning's dawn and the evening with songs of joy. ^8

You visit the earth, and water it.  You greatly enrich it. The river of [[people/YHVH|God]] is full of water.  You provide them grain, for so you have ordained it. ^9

You drench its furrows.  You level its ridges.  You soften it with showers.  You bless it with a crop. ^10

You crown the year with your bounty.  Your carts overflow with abundance. ^11

The wilderness grasslands overflow.  The hills are clothed with gladness. ^12

The pastures are covered with flocks.  The valleys also are clothed with grain.  They shout for joy!  They also sing. ^13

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