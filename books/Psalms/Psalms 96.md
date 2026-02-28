---
type: chapter
book: Psalms 
book_id: 19 
chapter: 96
verses: 13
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
## Chapter 96
Sing to Yahweh a new song!  Sing to Yahweh, all the earth. ^1

Sing to Yahweh!  Bless his name!  Proclaim his salvation from day to day! ^2

Declare his glory among the nations, his marvelous works among all the peoples. ^3

For great is Yahweh, and greatly to be praised! He is to be feared above all gods. ^4

For all the gods of the peoples are idols, but Yahweh made the heavens. ^5

Honor and majesty are before him.  Strength and beauty are in his sanctuary. ^6

Ascribe to Yahweh, you families of nations, ascribe to Yahweh glory and strength. ^7

Ascribe to Yahweh the glory due to his name.  Bring an offering, and come into his courts. ^8

Worship Yahweh in holy array.  Tremble before him, all the earth. ^9

Say among the nations, "Yahweh reigns."  The world is also established.  It can't be moved.  He will judge the peoples with equity. ^10

Let the heavens be glad, and let the earth rejoice. Let the sea roar, and its fullness! ^11

Let the field and all that is in it exult!  Then all the trees of the woods shall sing for joy ^12

before Yahweh; for he comes, for he comes to judge the earth. He will judge the world with righteousness, the peoples with his truth. ^13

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