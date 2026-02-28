---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 4
verses: 14
---
# Zechariah 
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
## Chapter 4
The angel who talked with me came again, and wakened me, as a man who is wakened out of his sleep. ^1

He said to me, "What do you see?"  I said, "I have seen, and behold, a lampstand all of gold, with its bowl on the top of it, and its seven lamps thereon; there are seven pipes to each of the lamps, which are on the top of it; ^2

and two olive trees by it, one on the right side of the bowl, and the other on the left side of it." ^3

I answered and spoke to the angel who talked with me, saying, "What are these, my lord?" ^4

Then the angel who talked with me answered me, "Don't you know what these are?"  I said, "No, my lord." ^5

Then he answered and spoke to me, saying, "This is the word of Yahweh to [[people/Zerubbabel_2|Zerubbabel]], saying, 'Not by might, nor by power, but by my Spirit,' says Yahweh of Armies. ^6

Who are you, great mountain?  Before [[people/Zerubbabel_2|Zerubbabel]] you are a plain; and he will bring out the capstone with shouts of 'Grace, grace, to it!'" ^7

Moreover the word of Yahweh came to me, saying, ^8

"The hands of [[people/Zerubbabel_2|Zerubbabel]] have laid the foundation of this house. His hands shall also finish it; and you will know that Yahweh of Armies has sent me to you. ^9

Indeed, who despises the day of small things? For these seven shall rejoice, and shall see the plumb line in the hand of [[people/Zerubbabel_2|Zerubbabel]].  These are the eyes of Yahweh, which run back and forth through the whole earth." ^10

Then I asked him, "What are these two olive trees on the right side of the lampstand and on the left side of it?" ^11

I asked him the second time, "What are these two olive branches, which are beside the two golden spouts, that pour the golden oil out of themselves?" ^12

He answered me, "Don't you know what these are?" I said, "No, my lord." ^13

Then he said, "These are the two anointed ones who stand by the Lord of the whole earth." ^14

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