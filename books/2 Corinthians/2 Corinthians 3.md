---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 3
verses: 18
---
# 2 Corinthians 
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
## Chapter 3
Are we beginning again to commend ourselves?  Or do we need, as do some, letters of commendation to you or from you? ^1

You are our letter, written in our hearts, known and read by all men; ^2

being revealed that you are a letter of [[people/YHVH|Christ]], served by us, written not with ink, but with the Spirit of the living God; not in tablets of stone, but in tablets that are hearts of flesh. ^3

Such confidence we have through [[people/YHVH|Christ]] toward [[people/YHVH|God]]; ^4

not that we are sufficient of ourselves, to account anything as from ourselves; but our sufficiency is from [[people/YHVH|God]]; ^5

who also made us sufficient as servants of a new covenant; not of the letter, but of the Spirit.  For the letter kills, but the Spirit gives life. ^6

But if the service of death, written engraved on stones, came with glory, so that the children of [[people/Jacob|Israel]] could not look steadfastly on the face of [[people/Moses|Moses]] for the glory of his face; which was passing away: ^7

won't service of the Spirit be with much more glory? ^8

For if the service of condemnation has glory, the service of righteousness exceeds much more in glory. ^9

For most certainly that which has been made glorious has not been made glorious in this respect, by reason of the glory that surpasses. ^10

For if that which passes away was with glory, much more that which remains is in glory. ^11

Having therefore such a hope, we use great boldness of speech, ^12

and not as [[people/Moses|Moses]], who put a veil on his face, that the children of [[people/Jacob|Israel]] wouldn't look steadfastly on the end of that which was passing away. ^13

But their minds were hardened, for until this very day at the reading of the old covenant the same veil remains, because in [[people/YHVH|Christ]] it passes away. ^14

But to this day, when [[people/Moses|Moses]] is read, a veil lies on their heart. ^15

But whenever one turns to the [[people/YHVH|Lord]], the veil is taken away. ^16

Now the [[people/YHVH|Lord]] is the Spirit and where the Spirit of the Lord is, there is liberty. ^17

But we all, with unveiled face beholding as in a mirror the glory of the [[people/YHVH|Lord]], are transformed into the same image from glory to glory, even as from the Lord, the Spirit. ^18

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