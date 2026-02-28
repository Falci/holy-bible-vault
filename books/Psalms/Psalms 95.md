---
type: chapter
book: Psalms 
book_id: 19 
chapter: 95
verses: 11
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
## Chapter 95
Oh come, let's sing to Yahweh.  Let's shout aloud to the rock of our salvation! ^1

Let's come before his presence with thanksgiving. Let's extol him with songs! ^2

For Yahweh is a great [[people/YHVH|God]], a great King above all gods. ^3

In his hand are the deep places of the earth.  The heights of the mountains are also his. ^4

The sea is his, and he made it.  His hands formed the dry land. ^5

Oh come, let's worship and bow down.  Let's kneel before Yahweh, our [[people/YHVH|Maker]], ^6

for he is our [[people/YHVH|God]].  We are the people of his pasture, and the sheep in his care.  Today, oh that you would hear his voice! ^7

Don't harden your heart, as at Meribah, as in the day of Massah in the wilderness, ^8

when your fathers tempted me, tested me, and saw my work. ^9

Forty long years I was grieved with that generation, and said, "It is a people that errs in their heart. They have not known my ways." ^10

Therefore I swore in my wrath, "They won't enter into my rest." ^11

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