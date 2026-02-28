---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 2
verses: 10
---
# Ezekiel 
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
## Chapter 2
He said to me, [[people/Ezekiel|Son of man]], stand on your feet, and I will speak with you. ^1

The Spirit entered into me when he spoke to me, and set me on my feet; and I heard him who spoke to me. ^2

He said to me, [[people/Ezekiel|Son of man]], I send you to the children of [[people/Jacob|Israel]], to nations that are rebellious, which have rebelled against me: they and their fathers have transgressed against me even to this very day. ^3

The children are impudent and stiff-hearted: I am sending you to them; and you shall tell them, Thus says the Lord Yahweh. ^4

They, whether they will hear, or whether they will forbear, (for they are a rebellious house), yet shall know that there has been a prophet among them. ^5

You, son of man, don't be afraid of them, neither be afraid of their words, though briers and thorns are with you, and you do dwell among scorpions:  don't be afraid of their words, nor be dismayed at their looks, though they are a rebellious house. ^6

You shall speak my words to them, whether they will hear, or whether they will forbear; for they are most rebellious. ^7

But you, son of man, hear what I tell you; don't be you rebellious like that rebellious house:  open your mouth, and eat that which I give you. ^8

When I looked, behold, a hand was put forth to me; and, behold, a scroll of a book was therein; ^9

He spread it before me:  and it was written within and without; and there were written therein lamentations, and mourning, and woe. ^10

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