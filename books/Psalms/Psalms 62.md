---
type: chapter
book: Psalms 
book_id: 19 
chapter: 62
verses: 12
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
## Chapter 62
<<For the Chief Musician.  To Jeduthan.  A Psalm by David.>> My soul rests in [[people/YHVH|God]] alone.  My salvation is from him. ^1

He alone is my rock and my salvation, my fortress--I will never be greatly shaken. ^2

How long will you assault a man, would all of you throw him down, Like a leaning wall, like a tottering fence? ^3

They fully intend to throw him down from his lofty place. They delight in lies.  They bless with their mouth, but they curse inwardly.  Selah. ^4

My soul, wait in silence for [[people/YHVH|God]] alone, for my expectation is from him. ^5

He alone is my rock and my salvation, my fortress. I will not be shaken. ^6

With [[people/YHVH|God]] is my salvation and my honor.  The rock of my strength, and my refuge, is in God. ^7

Trust in him at all times, you people.  Pour out your heart before him.  [[people/YHVH|God]] is a refuge for us.  Selah. ^8

Surely men of low degree are just a breath, and men of high degree are a lie.  In the balances they will go up. They are together lighter than a breath. ^9

Don't trust in oppression.  Don't become vain in robbery. If riches increase, don't set your heart on them. ^10

[[people/YHVH|God]] has spoken once; twice I have heard this, that power belongs to God. ^11

Also to you, [[people/YHVH|Lord]], belongs loving kindness, for you reward every man according to his work. ^12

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