---
type: chapter
book: Exodus 
book_id: 2 
chapter: 31
verses: 18
---
# Exodus 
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
## Chapter 31
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Behold, I have called by name [[people/Bezalel|Bezalel]] the son of [[people/Uri|Uri]], the son of [[people/Hur|Hur]], of the tribe of [[people/Judah|Judah]]: ^2

and I have filled him with the Spirit of [[people/YHVH|God]], in wisdom, and in understanding, and in knowledge, and in all manner of workmanship, ^3

to devise skillful works, to work in gold, and in silver, and in brass, ^4

and in cutting of stones for setting, and in carving of wood, to work in all manner of workmanship. ^5

I, behold, I have appointed with him [[people/Oholiab|Oholiab]], the son of [[people/Ahisamach|Ahisamach]], of the tribe of [[people/Dan|Dan]]; and in the heart of all who are wise-hearted I have put wisdom, that they may make all that I have commanded you: ^6

the tent of meeting, the ark of the testimony, the mercy seat that is on it, all the furniture of the Tent, ^7

the table and its vessels, the pure lampstand with all its vessels, the altar of incense, ^8

the altar of burnt offering with all its vessels, the basin and its base, ^9

the finely worked garments--the holy garments for [[people/Aaron|Aaron]] the priest-- the garments of his sons to minister in the priest's office, ^10

the anointing oil, and the incense of sweet spices for the holy place:  according to all that I have commanded you they shall do." ^11

Yahweh spoke to [[people/Moses|Moses]], saying, ^12

"Speak also to the children of [[people/Jacob|Israel]], saying, 'Most certainly you shall keep my Sabbaths:  for it is a sign between me and you throughout your generations; that you may know that I am Yahweh who sanctifies you. ^13

You shall keep the Sabbath therefore; for it is holy to you. Everyone who profanes it shall surely be put to death; for whoever does any work therein, that soul shall be cut off from among his people. ^14

Six days shall work be done, but on the seventh day is a Sabbath of solemn rest, holy to Yahweh.  Whoever does any work on the Sabbath day shall surely be put to death. ^15

Therefore the children of [[people/Jacob|Israel]] shall keep the Sabbath, to observe the Sabbath throughout their generations, for a perpetual covenant. ^16

It is a sign between me and the children of [[people/Jacob|Israel]] forever; for in six days Yahweh made heaven and earth, and on the seventh day he rested, and was refreshed.'" ^17

He gave to [[people/Moses|Moses]], when he finished speaking with him on Mount Sinai, the two tablets of the testimony, stone tablets, written with [[people/YHVH|God]]'s finger. ^18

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