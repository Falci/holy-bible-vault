---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 4
verses: 16
---
# 1 Timothy 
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
## Chapter 4
But the Spirit says expressly that in later times some will fall away from the faith, paying attention to seducing spirits and doctrines of demons, ^1

through the hypocrisy of men who speak lies, branded in their own conscience as with a hot iron; ^2

forbidding marriage and commanding to abstain from foods which [[people/YHVH|God]] created to be received with thanksgiving by those who believe and know the truth. ^3

For every creature of [[people/YHVH|God]] is good, and nothing is to be rejected, if it is received with thanksgiving. ^4

For it is sanctified through the word of [[people/YHVH|God]] and prayer. ^5

If you instruct the brothers of these things, you will be a good servant of [[people/YHVH|Christ Jesus]], nourished in the words of the faith, and of the good doctrine which you have followed. ^6

But refuse profane and old wives' fables.  Exercise yourself toward godliness. ^7

For bodily exercise has some value, but godliness has value in all things, having the promise of the life which is now, and of that which is to come. ^8

This saying is faithful and worthy of all acceptance. ^9

For to this end we both labor and suffer reproach, because we have set our trust in the living God, who is the [[people/YHVH|Savior]] of all men, especially of those who believe. ^10

Command and teach these things. ^11

Let no man despise your youth; but be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity. ^12

Until I come, pay attention to reading, to exhortation, and to teaching. ^13

Don't neglect the gift that is in you, which was given to you by prophecy, with the laying on of the hands of the elders. ^14

Be diligent in these things.  Give yourself wholly to them, that your progress may be revealed to all. ^15

Pay attention to yourself, and to your teaching. Continue in these things, for in doing this you will save both yourself and those who hear you. ^16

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