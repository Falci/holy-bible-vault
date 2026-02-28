---
type: chapter
book: Psalms 
book_id: 19 
chapter: 48
verses: 14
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
## Chapter 48
<<A Song.  A Psalm by the sons of Korah.>> Great is Yahweh, and greatly to be praised, in the city of our [[people/YHVH|God]], in his holy mountain. ^1

Beautiful in elevation, the joy of the whole earth, is Mount Zion, on the north sides, the city of the great King. ^2

[[people/YHVH|God]] has shown himself in her citadels as a refuge. ^3

For, behold, the kings assembled themselves, they passed by together. ^4

They saw it, then they were amazed.  They were dismayed. They hurried away. ^5

Trembling took hold of them there, pain, as of a woman in travail. ^6

With the east wind, you break the ships of Tarshish. ^7

As we have heard, so we have seen, in the city of Yahweh of Armies, in the city of our [[people/YHVH|God]].  God will establish it forever.  Selah. ^8

We have thought about your loving kindness, [[people/YHVH|God]], in the midst of your temple. ^9

As is your name, [[people/YHVH|God]], so is your praise to the ends of the earth. Your right hand is full of righteousness. ^10

Let Mount Zion be glad!  Let the daughters of [[people/Judah|Judah]] rejoice, Because of your judgments. ^11

Walk about Zion, and go around her.  Number its towers. ^12

Mark well her bulwarks.  Consider her palaces, that you may tell it to the next generation. ^13

For this [[people/YHVH|God]] is our God forever and ever.  He will be our guide even to death. ^14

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