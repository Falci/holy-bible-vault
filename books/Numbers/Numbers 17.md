---
type: chapter
book: Numbers 
book_id: 4 
chapter: 17
verses: 13
---
# Numbers 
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
## Chapter 17
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Speak to the children of [[people/Jacob|Israel]], and take of them rods, one for each fathers' house, of all their princes according to their fathers' houses, twelve rods:  write you every man's name on his rod. ^2

You shall write [[people/Aaron|Aaron]]'s name on the rod of [[people/Levi|Levi]]; for there shall be one rod for each head of their fathers' houses. ^3

You shall lay them up in the tent of meeting before the testimony, where I meet with you. ^4

It shall happen, that the rod of the man whom I shall choose shall bud:  and I will make to cease from me the murmurings of the children of [[people/Jacob|Israel]], which they murmur against you. ^5

[[people/Moses|Moses]] spoke to the children of [[people/Jacob|Israel]]; and all their princes gave him rods, for each prince one, according to their fathers' houses, even twelve rods:  and the rod of [[people/Aaron|Aaron]] was among their rods. ^6

[[people/Moses|Moses]] laid up the rods before Yahweh in the tent of the testimony. ^7

It happened on the next day, that [[people/Moses|Moses]] went into the tent of the testimony; and behold, the rod of [[people/Aaron|Aaron]] for the house of [[people/Levi|Levi]] was budded, and put forth buds, and produced blossoms, and bore ripe almonds. ^8

[[people/Moses|Moses]] brought out all the rods from before Yahweh to all the children of [[people/Jacob|Israel]]:  and they looked, and took every man his rod. ^9

Yahweh said to [[people/Moses|Moses]], Put back the rod of [[people/Aaron|Aaron]] before the testimony, to be kept for a token against the children of rebellion; that you may make an end of their murmurings against me, that they not die. ^10

Thus did [[people/Moses|Moses]]:  as Yahweh commanded him, so did he. ^11

The children of [[people/Jacob|Israel]] spoke to [[people/Moses|Moses]], saying, Behold, we perish, we are undone, we are all undone. ^12

Everyone who comes near, who comes near to the tent of Yahweh, dies: shall we perish all of us? ^13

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