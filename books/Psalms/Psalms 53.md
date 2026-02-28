---
type: chapter
book: Psalms 
book_id: 19 
chapter: 53
verses: 6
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
## Chapter 53
<<For the Chief Musician.  To the tune of "Mahalath." A contemplation by David.>> The fool has said in his heart, "There is no [[people/YHVH|God]]." They are corrupt, and have done abominable iniquity. There is no one who does good. ^1

[[people/YHVH|God]] looks down from heaven on the children of men, to see if there are any who understood, who seek after God. ^2

Every one of them has gone back.  They have become filthy together. There is no one who does good, no, not one. ^3

Have the workers of iniquity no knowledge, who eat up my people as they eat bread, and don't call on [[people/YHVH|God]]? ^4

There they were in great fear, where no fear was, for [[people/YHVH|God]] has scattered the bones of him who encamps against you. You have put them to shame, because God has rejected them. ^5

Oh that the salvation of Israel would come out of Zion!  When [[people/YHVH|God]] brings back his people from captivity, then Jacob shall rejoice, and Israel shall be glad. ^6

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