---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 39
verses: 8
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
## Chapter 39
At that time, Merodach [[people/Baladan|Baladan]] the son of Baladan, king of Babylon, sent letters and a present to [[people/Hezekiah|Hezekiah]]; for he heard that he had been sick, and had recovered. ^1

[[people/Hezekiah|Hezekiah]] was pleased with them, and showed them the house of his precious things, the silver, and the gold, the spices, and the precious oil, and all the house of his armor, and all that was found in his treasures. There was nothing in his house, nor in all his dominion, that Hezekiah didn't show them. ^2

Then [[people/Isaiah|Isaiah]] the prophet came to king [[people/Hezekiah|Hezekiah]], and asked him, "What did these men say?  Where did they come from to you?" Hezekiah said, "They have come from a country far from me, even from Babylon." ^3

Then he asked, "What have they seen in your house?" [[people/Hezekiah|Hezekiah]] answered, "They have seen all that is in my house. There is nothing among my treasures that I have not shown them." ^4

Then said [[people/Isaiah|Isaiah]] to [[people/Hezekiah|Hezekiah]], "Hear the word of Yahweh of Armies: ^5

'Behold, the days are coming when all that is in your house, and that which your fathers have stored up until this day, will be carried to Babylon.  Nothing will be left,' says Yahweh. ^6

'They will take away your sons who will issue from you, whom you shall father, and they will be eunuchs in the king of Babylon's palace.'" ^7

Then [[people/Hezekiah|Hezekiah]] said to [[people/Isaiah|Isaiah]], "Yahweh's word which you have spoken is good."  He said moreover, "For there will be peace and truth in my days." ^8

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