---
type: chapter
book: Psalms 
book_id: 19 
chapter: 41
verses: 13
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
## Chapter 41
<<For the Chief Musician.  A Psalm by David.>> Blessed is he who considers the poor.  Yahweh will deliver him in the day of evil. ^1

Yahweh will preserve him, and keep him alive. He shall be blessed on the earth, and he will not surrender him to the will of his enemies. ^2

Yahweh will sustain him on his sickbed, and restore him from his bed of illness. ^3

I said, "Yahweh, have mercy on me!  Heal me, for I have sinned against you." ^4

My enemies speak evil against me:  "When will he die, and his name perish?" ^5

If he comes to see me, he speaks falsehood.  His heart gathers iniquity to itself.  When he goes abroad, he tells it. ^6

All who hate me whisper together against me.  They imagine the worst for me. ^7

"An evil disease," they say, "has afflicted him. Now that he lies he shall rise up no more." ^8

Yes, my own familiar friend, in whom I trusted, who ate bread with me, has lifted up his heel against me. ^9

But you, Yahweh, have mercy on me, and raise me up, that I may repay them. ^10

By this I know that you delight in me, because my enemy doesn't triumph over me. ^11

As for me, you uphold me in my integrity, and set me in your presence forever. ^12

Blessed be Yahweh, the God of Israel, from everlasting and to everlasting!  Amen and amen. ^13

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