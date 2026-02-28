---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 62
verses: 12
---
# Isaiah 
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
## Chapter 62
For Zion's sake will I not hold my peace, and for Jerusalem's sake I will not rest, until her righteousness go forth as brightness, and her salvation as a lamp that burns. ^1

The nations shall see your righteousness, and all kings your glory, and you shall be called by a new name, which the mouth of Yahweh shall name. ^2

You shall also be a crown of beauty in the hand of Yahweh, and a royal diadem in the hand of your [[people/YHVH|God]]. ^3

You shall no more be termed Forsaken; neither shall your land any more be termed Desolate:  but you shall be called Hephzibah, and your land Beulah; for Yahweh delights in you, and your land shall be married. ^4

For as a young man marries a virgin, so shall your sons marry you; and as the bridegroom rejoices over the bride, so shall your [[people/YHVH|God]] rejoice over you. ^5

I have set watchmen on your walls, Jerusalem; they shall never hold their peace day nor night:  you who call on Yahweh, take no rest, ^6

and give him no rest, until he establishes, and until he makes Jerusalem a praise in the earth. ^7

Yahweh has sworn by his right hand, and by the arm of his strength, Surely I will no more give your grain to be food for your enemies; and foreigners shall not drink your new wine, for which you have labored: ^8

but those who have garnered it shall eat it, and praise Yahweh; and those who have gathered it shall drink it in the courts of my sanctuary. ^9

Go through, go through the gates; prepare you the way of the people; cast up, cast up the highway; gather out the stones; lift up a banner for the peoples. ^10

Behold, Yahweh has proclaimed to the end of the earth, Say you to the daughter of Zion, Behold, your salvation comes; behold, his reward is with him, and his recompense before him. ^11

They shall call them The holy people, The redeemed of Yahweh: and you shall be called Sought out, A city not forsaken. ^12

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