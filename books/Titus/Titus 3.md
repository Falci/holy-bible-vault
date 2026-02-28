---
type: chapter
book: Titus 
book_id: 56 
chapter: 3
verses: 15
---
# Titus 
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
Remind them to be in subjection to rulers and to authorities, to be obedient, to be ready for every good work, ^1

to speak evil of no one, not to be contentious, to be gentle, showing all humility toward all men. ^2

For we were also once foolish, disobedient, deceived, serving various lusts and pleasures, living in malice and envy, hateful, and hating one another. ^3

But when the kindness of God our Savior and his love toward mankind appeared, ^4

not by works of righteousness, which we did ourselves, but according to his mercy, he saved us, through the washing of regeneration and renewing by the Holy Spirit, ^5

whom he poured out on us richly, through [[people/YHVH|Jesus Christ]] our [[people/YHVH|Savior]]; ^6

that, being justified by his grace, we might be made heirs according to the hope of eternal life. ^7

This saying is faithful, and concerning these things I desire that you affirm confidently, so that those who have believed [[people/YHVH|God]] may be careful to maintain good works. These things are good and profitable to men; ^8

but shun foolish questionings, genealogies, strife, and disputes about the law; for they are unprofitable and vain. ^9

Avoid a factious man after a first and second warning; ^10

knowing that such a one is perverted, and sins, being self-condemned. ^11

When I send [[people/Artemas|Artemas]] to you, or [[people/Tychicus|Tychicus]], be diligent to come to me to Nicopolis, for I have determined to winter there. ^12

Send [[people/Zenas|Zenas]], the lawyer, and [[people/Apollos|Apollos]] on their journey speedily, that nothing may be lacking for them. ^13

Let our people also learn to maintain good works for necessary uses, that they may not be unfruitful. ^14

All who are with me greet you.  Greet those who love us in faith. Grace be with you all.  Amen. ^15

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