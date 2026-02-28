---
type: chapter
book: Revelation 
book_id: 66 
chapter: 22
verses: 21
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
## Chapter 22
He showed me a{TR adds "pure"} river of water of life, clear as crystal, proceeding out of the throne of [[people/YHVH|God]] and of the [[people/YHVH|Lamb]], ^1

in the middle of its street.  On this side of the river and on that was the tree of life, bearing twelve kinds of fruits, yielding its fruit every month.  The leaves of the tree were for the healing of the nations. ^2

There will be no curse any more.  The throne of [[people/YHVH|God]] and of the [[people/YHVH|Lamb]] will be in it, and his servants serve him. ^3

They will see his face, and his name will be on their foreheads. ^4

There will be no night, and they need no lamp light; for the Lord God will illuminate them.  They will reign forever and ever. ^5

He said to me, "These words are faithful and true. The Lord [[people/YHVH|God]] of the spirits of the prophets sent his angel to show to his bondservants the things which must happen soon." ^6

"Behold, I come quickly.  Blessed is he who keeps the words of the prophecy of this book." ^7

Now I, [[people/John_2|John]], am the one who heard and saw these things. When I heard and saw, I fell down to worship before the feet of the angel who had shown me these things. ^8

He said to me, "See you don't do it!  I am a fellow bondservant with you and with your brothers, the prophets, and with those who keep the words of this book.  Worship [[people/YHVH|God]]." ^9

He said to me, "Don't seal up the words of the prophecy of this book, for the time is at hand. ^10

He who acts unjustly, let him act unjustly still. He who is filthy, let him be filthy still.  He who is righteous, let him do righteousness still.  He who is holy, let him be holy still." ^11

"Behold, I come quickly.  My reward is with me, to repay to each man according to his work. ^12

I am the Alpha and the Omega, the First and the Last, the Beginning and the End. ^13

Blessed are those who do his commandments, that they may have the right to the tree of life, and may enter in by the gates into the city. ^14

Outside are the dogs, the sorcerers, the sexually immoral, the murderers, the idolaters, and everyone who loves and practices falsehood. ^15

I, [[people/YHVH|Jesus]], have sent my angel to testify these things to you for the assemblies.  I am the root and the offspring of [[people/David|David]]; the Bright and Morning Star." ^16

The Spirit and the bride say, "Come!"  He who hears, let him say, "Come!"  He who is thirsty, let him come. He who desires, let him take the water of life freely. ^17

I testify to everyone who hears the words of the prophecy of this book, if anyone adds to them, may [[people/YHVH|God]] add to him the plagues which are written in this book. ^18

If anyone takes away from the words of the book of this prophecy, may [[people/YHVH|God]] take away his part from the tree of life, and out of the holy city, which are written in this book. ^19

He who testifies these things says, "Yes, I come quickly." Amen!  Yes, come, [[people/YHVH|Lord Jesus]]. ^20

The grace of the [[people/YHVH|Lord Jesus]] Christ be with all the saints.  Amen. ^21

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