---
type: chapter
book: Psalms 
book_id: 19 
chapter: 111
verses: 10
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
## Chapter 111
Praise Yah!{Psalm 111 is an acrostic poem, with each verse after the initial "Praise Yah!" starting with a letter of the alphabet (ordered from Alef to Tav).} I will give thanks to Yahweh with my whole heart, in the council of the upright, and in the congregation. ^1

Yahweh's works are great, pondered by all those who delight in them. ^2

His work is honor and majesty.  His righteousness endures forever. ^3

He has caused his wonderful works to be remembered. Yahweh is gracious and merciful. ^4

He has given food to those who fear him.  He always remembers his covenant. ^5

He has shown his people the power of his works, in giving them the heritage of the nations. ^6

The works of his hands are truth and justice. All his precepts are sure. ^7

They are established forever and ever.  They are done in truth and uprightness. ^8

He has sent redemption to his people.  He has ordained his covenant forever.  His name is holy and awesome! ^9

The fear of Yahweh is the beginning of wisdom. All those who do his work have a good understanding. His praise endures forever! ^10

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