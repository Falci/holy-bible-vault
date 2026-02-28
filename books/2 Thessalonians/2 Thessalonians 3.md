---
type: chapter
book: 2 Thessalonians 
book_id: 53 
chapter: 3
verses: 18
---
# 2 Thessalonians 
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
## Chapter 3
Finally, brothers, pray for us, that the word of the [[people/YHVH|Lord]] may spread rapidly and be glorified, even as also with you; ^1

and that we may be delivered from unreasonable and evil men; for not all have faith. ^2

But the [[people/YHVH|Lord]] is faithful, who will establish you, and guard you from the evil one. ^3

We have confidence in the [[people/YHVH|Lord]] concerning you, that you both do and will do the things we command. ^4

May the [[people/YHVH|Lord]] direct your hearts into the love of [[people/YHVH|God]], and into the patience of [[people/YHVH|Christ]]. ^5

Now we command you, brothers, in the name of our [[people/YHVH|Lord Jesus Christ]], that you withdraw yourselves from every brother who walks in rebellion, and not after the tradition which they received from us. ^6

For you know how you ought to imitate us.  For we didn't behave ourselves rebelliously among you, ^7

neither did we eat bread from anyone's hand without paying for it, but in labor and travail worked night and day, that we might not burden any of you; ^8

not because we don't have the right, but to make ourselves an example to you, that you should imitate us. ^9

For even when we were with you, we commanded you this: "If anyone will not work, neither let him eat." ^10

For we hear of some who walk among you in rebellion, who don't work at all, but are busybodies. ^11

Now those who are that way, we command and exhort in the [[people/YHVH|Lord Jesus Christ]], that with quietness they work, and eat their own bread. ^12

But you, brothers, don't be weary in doing well. ^13

If any man doesn't obey our word in this letter, note that man, that you have no company with him, to the end that he may be ashamed. ^14

Don't count him as an enemy, but admonish him as a brother. ^15

Now may the [[people/YHVH|Lord]] of peace himself give you peace at all times in all ways.  The Lord be with you all. ^16

The greeting of me, [[people/Saul_2|Paul]], with my own hand, which is the sign in every letter:  this is how I write. ^17

The grace of our [[people/YHVH|Lord Jesus Christ]] be with you all.  Amen. ^18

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