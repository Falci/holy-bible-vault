---
type: chapter
book: Psalms 
book_id: 19 
chapter: 46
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
## Chapter 46
<<For the Chief Musician.  By the sons of Korah. According to Alamoth.Alamoth is a musical term.>> [[people/YHVH|God]] is our refuge and strength, a very present help in trouble. ^1

Therefore we won't be afraid, though the earth changes, though the mountains are shaken into the heart of the seas; ^2

though the waters of it roar and are troubled, though the mountains tremble with their swelling.  Selah. ^3

There is a river, the streams of which make the city of [[people/YHVH|God]] glad, the holy place of the tents of [[people/YHVH|the Most High]]. ^4

[[people/YHVH|God]] is in her midst.  She shall not be moved.  God will help her at dawn. ^5

The nations raged.  The kingdoms were moved.  He lifted his voice, and the earth melted. ^6

Yahweh of Armies is with us.  The [[people/YHVH|God of Jacob]] is our refuge.  Selah. ^7

Come, see Yahweh's works, what desolations he has made in the earth. ^8

He makes wars cease to the end of the earth.  He breaks the bow, and shatters the spear.  He burns the chariots in the fire. ^9

"Be still, and know that I am [[people/YHVH|God]].  I will be exalted among the nations.  I will be exalted in the earth." ^10

Yahweh of Armies is with us.  The [[people/YHVH|God of Jacob]] is our refuge.  Selah. ^11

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