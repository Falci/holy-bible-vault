---
type: chapter
book: Psalms 
book_id: 19 
chapter: 26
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
## Chapter 26
<<By David.>> Judge me, Yahweh, for I have walked in my integrity. I have trusted also in Yahweh without wavering. ^1

Examine me, Yahweh, and prove me.  Try my heart and my mind. ^2

For your loving kindness is before my eyes.  I have walked in your truth. ^3

I have not sat with deceitful men, neither will I go in with hypocrites. ^4

I hate the assembly of evil-doers, and will not sit with the wicked. ^5

I will wash my hands in innocence, so I will go about your altar, Yahweh; ^6

that I may make the voice of thanksgiving to be heard, and tell of all your wondrous works. ^7

Yahweh, I love the habitation of your house, the place where your glory dwells. ^8

Don't gather my soul with sinners, nor my life with bloodthirsty men; ^9

in whose hands is wickedness, their right hand is full of bribes. ^10

But as for me, I will walk in my integrity.  Redeem me, and be merciful to me. ^11

My foot stands in an even place.  In the congregations I will bless Yahweh. ^12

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