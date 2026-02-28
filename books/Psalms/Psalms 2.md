---
type: chapter
book: Psalms 
book_id: 19 
chapter: 2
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
## Chapter 2
Why do the nations rage, and the peoples plot a vain thing? ^1

The kings of the earth take a stand, and the rulers take counsel together, against Yahweh, and against his Anointed,{The word "Anointed" is the same as the word for "Messiah" or "Christ"} saying, ^2

"Let's break their bonds apart, and cast their cords from us." ^3

He who sits in the heavens will laugh.  The [[people/YHVH|Lord]] will have them in derision. ^4

Then he will speak to them in his anger, and terrify them in his wrath: ^5

"Yet I have set my king on my holy hill of Zion." ^6

I will tell of the decree.  Yahweh said to me, "You are my son. Today I have become your father. ^7

Ask of me, and I will give the nations for your inheritance, the uttermost parts of the earth for your possession. ^8

You shall break them with a rod of iron.  You shall dash them in pieces like a potter's vessel." ^9

Now therefore be wise, you kings.  Be instructed, you judges of the earth. ^10

Serve Yahweh with fear, and rejoice with trembling. ^11

Give sincere homage{or, Kiss the son}, lest he be angry, and you perish in the way, for his wrath will soon be kindled. Blessed are all those who take refuge in him. ^12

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