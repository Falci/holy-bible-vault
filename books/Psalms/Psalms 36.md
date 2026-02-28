---
type: chapter
book: Psalms 
book_id: 19 
chapter: 36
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
## Chapter 36
<<For the Chief Musician.  By David, the servant of Yahweh.>> An oracle is within my heart about the disobedience of the wicked: "There is no fear of [[people/YHVH|God]] before his eyes." ^1

For he flatters himself in his own eyes, too much to detect and hate his sin. ^2

The words of his mouth are iniquity and deceit. He has ceased to be wise and to do good. ^3

He plots iniquity on his bed.  He sets himself in a way that is not good.  He doesn't abhor evil. ^4

Your loving kindness, Yahweh, is in the heavens. Your faithfulness reaches to the skies. ^5

Your righteousness is like the mountains of [[people/YHVH|God]]. Your judgments are like a great deep.  Yahweh, you preserve man and animal. ^6

How precious is your loving kindness, [[people/YHVH|God]]!  The children of men take refuge under the shadow of your wings. ^7

They shall be abundantly satisfied with the abundance of your house. You will make them drink of the river of your pleasures. ^8

For with you is the spring of life.  In your light shall we see light. ^9

Oh continue your loving kindness to those who know you, your righteousness to the upright in heart. ^10

Don't let the foot of pride come against me.  Don't let the hand of the wicked drive me away. ^11

There the workers of iniquity are fallen.  They are thrust down, and shall not be able to rise. ^12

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