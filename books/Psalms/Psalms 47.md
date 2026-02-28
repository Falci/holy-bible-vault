---
type: chapter
book: Psalms 
book_id: 19 
chapter: 47
verses: 9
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
## Chapter 47
<<For the Chief Musician.  A Psalm by the sons of Korah.>> Oh clap your hands, all you nations.  Shout to [[people/YHVH|God]] with the voice of triumph! ^1

For Yahweh Most High is awesome.  He is a great King over all the earth. ^2

He subdues nations under us, and peoples under our feet. ^3

He chooses our inheritance for us, the glory of [[people/Jacob|Jacob]] whom he loved.  Selah. ^4

[[people/YHVH|God]] has gone up with a shout, Yahweh with the sound of a trumpet. ^5

Sing praise to [[people/YHVH|God]], sing praises.  Sing praises to our [[people/YHVH|King]], sing praises. ^6

For [[people/YHVH|God]] is the [[people/YHVH|King of all the earth]].  Sing praises with understanding. ^7

[[people/YHVH|God]] reigns over the nations.  God sits on his holy throne. ^8

The princes of the peoples are gathered together, the people of the [[people/YHVH|God]] of Abraham.  For the shields of the earth belong to God. He is greatly exalted! ^9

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