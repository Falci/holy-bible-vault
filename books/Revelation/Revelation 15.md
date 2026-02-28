---
type: chapter
book: Revelation 
book_id: 66 
chapter: 15
verses: 8
---
# Revelation 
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
## Chapter 15
I saw another great and marvelous sign in the sky: seven angels having the seven last plagues, for in them [[people/YHVH|God]]'s wrath is finished. ^1

I saw something like a sea of glass mixed with fire, and those who overcame the beast, his image,{TR adds "his mark,"} and the number of his name, standing on the sea of glass, having harps of [[people/YHVH|God]]. ^2

They sang the song of [[people/Moses|Moses]], [[people/Moses|the servant of God]], and the song of the [[people/YHVH|Lamb]], saying, "Great and marvelous are your works, Lord God, the [[people/YHVH|Almighty]]!  Righteous and true are your ways, you King of the nations. ^3

Who wouldn't fear you, Lord, and glorify your name?  For you only are holy.  For all the nations will come and worship before you. For your righteous acts have been revealed." ^4

After these things I looked, and the temple of the tabernacle of the testimony in heaven was opened. ^5

The seven angels who had the seven plagues came out, clothed with pure, bright linen, and wearing golden sashes around their breasts. ^6

One of the four living creatures gave to the seven angels seven golden bowls full of the wrath of [[people/YHVH|God]], who lives forever and ever. ^7

The temple was filled with smoke from the glory of [[people/YHVH|God]], and from his power.  No one was able to enter into the temple, until the seven plagues of the seven angels would be finished. ^8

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