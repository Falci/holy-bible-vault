---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 27
verses: 9
---
# 2 Chronicles 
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
## Chapter 27
[[people/Jotham_2|Jotham]] was twenty-five years old when he began to reign; and he reigned sixteen years in Jerusalem:  and his mother's name was Jerushah the daughter of [[people/Zadok_2|Zadok]]. ^1

He did that which was right in the eyes of Yahweh, according to all that his father [[people/Azariah_3|Uzziah]] had done: however he didn't enter into the temple of Yahweh. The people did yet corruptly. ^2

He built the upper gate of the house of Yahweh, and on the wall of Ophel he built much. ^3

Moreover he built cities in the hill country of Judah, and in the forests he built castles and towers. ^4

He fought also with the king of the children of Ammon, and prevailed against them.  The children of Ammon gave him the same year one hundred talents of silver, and ten thousand measures of wheat, and ten thousand of barley. So much did the children of Ammon render to him, in the second year also, and in the third. ^5

So [[people/Jotham_2|Jotham]] became mighty, because he ordered his ways before Yahweh his God. ^6

Now the rest of the acts of [[people/Jotham_2|Jotham]], and all his wars, and his ways, behold, they are written in the book of the kings of Israel and Judah. ^7

He was five and twenty years old when he began to reign, and reigned sixteen years in Jerusalem. ^8

[[people/Jotham_2|Jotham]] slept with his fathers, and they buried him in the city of [[people/David|David]]:  and [[people/Ahaz|Ahaz]] his son reigned in his place. ^9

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