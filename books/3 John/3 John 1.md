---
type: chapter
book: 3 John 
book_id: 64 
chapter: 1
verses: 14
---
# 3 John 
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
The elder to [[people/Gaius|Gaius]] the beloved, whom I love in truth. ^1

Beloved, I pray that you may prosper in all things and be healthy, even as your soul prospers. ^2

For I rejoiced greatly, when brothers came and testified about your truth, even as you walk in truth. ^3

I have no greater joy than this, to hear about my children walking in truth. ^4

Beloved, you do a faithful work in whatever you accomplish for those who are brothers and strangers. ^5

They have testified about your love before the assembly. You will do well to send them forward on their journey in a manner worthy of [[people/YHVH|God]], ^6

because for the sake of the Name they went out, taking nothing from the Gentiles. ^7

We therefore ought to receive such, that we may be fellow workers for the truth. ^8

I wrote to the assembly, but [[people/Diotrephes|Diotrephes]], who loves to be first among them, doesn't accept what we say. ^9

Therefore, if I come, I will call attention to his deeds which he does, unjustly accusing us with wicked words. Not content with this, neither does he himself receive the brothers, and those who would, he forbids and throws out of the assembly. ^10

Beloved, don't imitate that which is evil, but that which is good. He who does good is of [[people/YHVH|God]].  He who does evil hasn't seen God. ^11

[[people/Demetrius_2|Demetrius]] has the testimony of all, and of the truth itself; yes, we also testify, and you know that our testimony is true. ^12

I had many things to write to you, but I am unwilling to write to you with ink and pen; ^13

but I hope to see you soon, and we will speak face to face. Peace be to you.  The friends greet you.  Greet the friends by name. ^14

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