---
type: chapter
book: Psalms 
book_id: 19 
chapter: 63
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
## Chapter 63
<<A Psalm by David, when he was in the desert of Judah.>> [[people/YHVH|God]], you are my God.  I will earnestly seek you.  My soul thirsts for you.  My flesh longs for you, in a dry and weary land, where there is no water. ^1

So I have seen you in the sanctuary, watching your power and your glory. ^2

Because your loving kindness is better than life, my lips shall praise you. ^3

So I will bless you while I live.  I will lift up my hands in your name. ^4

My soul shall be satisfied as with the richest food. My mouth shall praise you with joyful lips, ^5

when I remember you on my bed, and think about you in the night watches. ^6

For you have been my help.  I will rejoice in the shadow of your wings. ^7

My soul stays close to you.  Your right hand holds me up. ^8

But those who seek my soul, to destroy it, shall go into the lower parts of the earth. ^9

They shall be given over to the power of the sword. They shall be jackal food. ^10

But the king shall rejoice in [[people/YHVH|God]].  Everyone who swears by him will praise him, for the mouth of those who speak lies shall be silenced. ^11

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