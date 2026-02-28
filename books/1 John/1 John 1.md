---
type: chapter
book: 1 John 
book_id: 62 
chapter: 1
verses: 10
---
# 1 John 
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
## Chapter 1
That which was from the beginning, that which we have heard, that which we have seen with our eyes, that which we saw, and our hands touched, concerning the Word of life ^1

(and the life was revealed, and we have seen, and testify, and declare to you the life, the eternal life, which was with the [[people/YHVH_2|Father]], and was revealed to us); ^2

that which we have seen and heard we declare to you, that you also may have fellowship with us.  Yes, and our fellowship is with the [[people/YHVH_2|Father]], and with his [[people/YHVH|Son]], [[people/YHVH|Jesus Christ]]. ^3

And we write these things to you, that our joy may be fulfilled. ^4

This is the message which we have heard from him and announce to you, that [[people/YHVH|God]] is light, and in him is no darkness at all. ^5

If we say that we have fellowship with him and walk in the darkness, we lie, and don't tell the truth. ^6

But if we walk in the light, as he is in the light, we have fellowship with one another, and the blood of [[people/YHVH|Jesus]] Christ, his [[people/YHVH|Son]], cleanses us from all sin. ^7

If we say that we have no sin, we deceive ourselves, and the truth is not in us. ^8

If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness. ^9

If we say that we haven't sinned, we make him a liar, and his word is not in us. ^10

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