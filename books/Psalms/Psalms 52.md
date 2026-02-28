---
type: chapter
book: Psalms 
book_id: 19 
chapter: 52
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
## Chapter 52
<<For the Chief Musician.  A contemplation by David, when Doeg the Edomite came and told Saul, "David has come to Abimelech's house.">> Why do you boast of mischief, mighty man? [[people/YHVH|God]]'s loving kindness endures continually. ^1

Your tongue plots destruction, like a sharp razor, working deceitfully. ^2

You love evil more than good, lying rather than speaking the truth.  Selah. ^3

You love all devouring words, you deceitful tongue. ^4

[[people/YHVH|God]] will likewise destroy you forever.  He will take you up, and pluck you out of your tent, and root you out of the land of the living.  Selah. ^5

The righteous also will see it, and fear, and laugh at him, saying, ^6

"Behold, this is the man who didn't make [[people/YHVH|God]] his strength, but trusted in the abundance of his riches, and strengthened himself in his wickedness." ^7

But as for me, I am like a green olive tree in [[people/YHVH|God]]'s house. I trust in God's loving kindness forever and ever. ^8

I will give you thanks forever, because you have done it. I will hope in your name, for it is good, in the presence of your saints. ^9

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