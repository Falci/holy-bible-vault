---
type: chapter
book: Psalms 
book_id: 19 
chapter: 42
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
## Chapter 42
<<For the Chief Musician.  A contemplation by the sons of Korah.>> As the deer pants for the water brooks, so my soul pants after you, [[people/YHVH|God]]. ^1

My soul thirsts for [[people/YHVH|God]], for the living God.  When shall I come and appear before God? ^2

My tears have been my food day and night, while they continually ask me, "Where is your [[people/YHVH|God]]?" ^3

These things I remember, and pour out my soul within me, how I used to go with the crowd, and led them to the house of [[people/YHVH|God]], with the voice of joy and praise, a multitude keeping a holy day. ^4

Why are you in despair, my soul?  Why are you disturbed within me? Hope in [[people/YHVH|God]]!  For I shall still praise him for the saving help of his presence. ^5

My [[people/YHVH|God]], my soul is in despair within me.  Therefore I remember you from the land of the Jordan, the heights of Hermon, from the hill Mizar. ^6

Deep calls to deep at the noise of your waterfalls. All your waves and your billows have swept over me. ^7

Yahweh will command his loving kindness in the daytime. In the night his song shall be with me:  a prayer to the [[people/YHVH|God]] of my life. ^8

I will ask [[people/YHVH|God]], my rock, "Why have you forgotten me? Why do I go mourning because of the oppression of the enemy?" ^9

As with a sword in my bones, my adversaries reproach me, while they continually ask me, "Where is your [[people/YHVH|God]]?" ^10

Why are you in despair, my soul?  Why are you disturbed within me? Hope in [[people/YHVH|God]]!  For I shall still praise him, the saving help of my countenance, and my God. ^11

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