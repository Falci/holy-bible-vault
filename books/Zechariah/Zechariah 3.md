---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 3
verses: 10
---
# Zechariah 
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
He showed me [[people/Joshua_4|Joshua]] the high priest standing before the angel of Yahweh, and [[people/Satan|Satan]] standing at his right hand to be his adversary. ^1

Yahweh said to [[people/Satan|Satan]], "Yahweh rebuke you, Satan!  Yes, Yahweh who has chosen Jerusalem rebuke you!  Isn't this a burning stick plucked out of the fire?" ^2

Now [[people/Joshua_4|Joshua]] was clothed with filthy garments, and was standing before the angel. ^3

He answered and spoke to those who stood before him, saying, "Take the filthy garments off of him."  To him he said, "Behold, I have caused your iniquity to pass from you, and I will clothe you with rich clothing." ^4

I said, "Let them set a clean turban on his head." So they set a clean turban on his head, and clothed him; and the angel of Yahweh was standing by. ^5

The angel of Yahweh protested to [[people/Joshua_4|Joshua]], saying, ^6

"Thus says Yahweh of Armies:  'If you will walk in my ways, and if you will keep my charge, then you also shall judge my house, and shall also keep my courts, and I will give you a place of access among these who stand by. ^7

Hear now, [[people/Joshua_4|Joshua]] the high priest, you and your fellows who sit before you; for they are men who are a sign: for, behold, I will bring forth my servant, the [[people/Joshua_4|Branch]]. ^8

For, behold, the stone that I have set before [[people/Joshua_4|Joshua]]; on one stone are seven eyes:  behold, I will engrave the engraving of it,' says Yahweh of Armies, 'and I will remove the iniquity of that land in one day. ^9

In that day,' says Yahweh of Armies, 'you will invite every man his neighbor under the vine and under the fig tree.'" ^10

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