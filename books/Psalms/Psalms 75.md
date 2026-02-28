---
type: chapter
book: Psalms 
book_id: 19 
chapter: 75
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
## Chapter 75
<<For the Chief Musician.  To the tune of "Do Not Destroy." A Psalm by Asaph.  A song.>> We give thanks to you, [[people/YHVH|God]]. We give thanks, for your Name is near.  Men tell about your wondrous works. ^1

When I choose the appointed time, I will judge blamelessly. ^2

The earth and all its inhabitants quake.  I firmly hold its pillars.  Selah. ^3

I said to the arrogant, "Don't boast!"  I said to the wicked, "Don't lift up the horn. ^4

Don't lift up your horn on high.  Don't speak with a stiff neck." ^5

For neither from the east, nor from the west, nor yet from the south, comes exaltation. ^6

But [[people/YHVH|God]] is the judge.  He puts down one, and lifts up another. ^7

For in the hand of Yahweh there is a cup, full of foaming wine mixed with spices.  He pours it out.  Indeed the wicked of the earth drink and drink it to its very dregs. ^8

But I will declare this forever:  I will sing praises to the [[people/YHVH|God of Jacob]]. ^9

I will cut off all the horns of the wicked, but the horns of the righteous shall be lifted up. ^10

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