---
type: chapter
book: Psalms 
book_id: 19 
chapter: 16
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
## Chapter 16
<<A Poem by David.>> Preserve me, [[people/YHVH|God]], for in you do I take refuge. ^1

My soul, you have said to Yahweh, "You are my Lord. Apart from you I have no good thing." ^2

As for the saints who are in the earth, they are the excellent ones in whom is all my delight. ^3

Their sorrows shall be multiplied who give gifts to another god. Their drink offerings of blood I will not offer, nor take their names on my lips. ^4

Yahweh assigned my portion and my cup.  You made my lot secure. ^5

The lines have fallen to me in pleasant places.  Yes, I have a good inheritance. ^6

I will bless Yahweh, who has given me counsel.  Yes, my heart instructs me in the night seasons. ^7

I have set Yahweh always before me.  Because he is at my right hand, I shall not be moved. ^8

Therefore my heart is glad, and my tongue rejoices. My body shall also dwell in safety. ^9

For you will not leave my soul in Sheol, neither will you allow your holy one to see corruption. ^10

You will show me the path of life.  In your presence is fullness of joy.  In your right hand there are pleasures forevermore. ^11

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