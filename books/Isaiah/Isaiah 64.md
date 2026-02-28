---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 64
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
## Chapter 64
Oh that you would tear the heavens, that you would come down, that the mountains might quake at your presence, ^1

as when fire kindles the brushwood, [and] the fire causes the waters to boil; to make your name known to your adversaries, that the nations may tremble at your presence! ^2

When you did terrible things which we didn't look for, you came down, the mountains quaked at your presence. ^3

For from of old men have not heard, nor perceived by the ear, neither has the eye seen a [[people/YHVH|God]] besides you, who works for him who waits for him. ^4

You meet him who rejoices and works righteousness, those who remember you in your ways:  behold, you were angry, and we sinned: in them [have we been] of long time; and shall we be saved? ^5

For we have all become as one who is unclean, and all our righteousness is as a polluted garment:  and we all fade as a leaf; and our iniquities, like the wind, take us away. ^6

There is none who calls on your name, who stirs up himself to take hold of you; for you have hid your face from us, and have consumed us by means of our iniquities. ^7

But now, Yahweh, you are our [[people/YHVH|Father]]; we are the clay, and you our potter; and we all are the work of your hand. ^8

Don't be furious, Yahweh, neither remember iniquity forever: see, look, we beg you, we are all your people. ^9

Your holy cities are become a wilderness, Zion is become a wilderness, Jerusalem a desolation. ^10

Our holy and our beautiful house, where our fathers praised you, is burned with fire; and all our pleasant places are laid waste. ^11

Will you refrain yourself for these things, Yahweh? will you hold your peace, and afflict us very sore? ^12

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