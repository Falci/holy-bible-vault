---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 1
verses: 14
---
# Hebrews 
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
## Chapter 1
[[people/YHVH_2|God]], having in the past spoken to the fathers through the prophets at many times and in various ways, ^1

has at the end of these days spoken to us by his [[people/YHVH|Son]], whom he appointed heir of all things, through whom also he made the worlds. ^2

His Son is the radiance of his glory, the very image of his substance, and upholding all things by the word of his power, when he had by himself made purification for our sins, sat down on the right hand of the Majesty on high; ^3

having become so much better than the angels, as he has inherited a more excellent name than they have. ^4

For to which of the angels did he say at any time, "You are my [[people/YHVH|Son]]. Today have I become your father?"{Psalm 2:7} and again, "I will be to him a [[people/YHVH_2|Father]], and he will be to me a Son?"{2 Samuel 7:14; 1 Chronicles 17:13} ^5

Again, when he brings in the firstborn into the world he says, "Let all the angels of [[people/YHVH|God]] worship him." ^6

Of the angels he says, "Who makes his angels winds, and his servants a flame of fire."{Psalm 104:4} ^7

But of the [[people/YHVH|Son]] he says, "Your throne, O [[people/YHVH|God]], is forever and ever. The scepter of uprightness is the scepter of your Kingdom. ^8

You have loved righteousness, and hated iniquity; therefore [[people/YHVH|God]], your [[people/YHVH_2|God]], has anointed you with the oil of gladness above your fellows."{Psalm 45:6-7} ^9

And, "You, [[people/YHVH|Lord]], in the beginning, laid the foundation of the earth. The heavens are the works of your hands. ^10

They will perish, but you continue.  They all will grow old like a garment does. ^11

As a mantle, you will roll them up, and they will be changed; but you are the same.  Your years will not fail."{Psalm 102:25-27} ^12

But which of the angels has he told at any time, "Sit at my right hand, until I make your enemies the footstool of your feet?"{Psalm 110:1} ^13

Aren't they all serving spirits, sent out to do service for the sake of those who will inherit salvation? ^14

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