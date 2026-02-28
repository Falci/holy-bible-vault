---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 2
verses: 15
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
## Chapter 2
I exhort therefore, first of all, that petitions, prayers, intercessions, and givings of thanks, be made for all men: ^1

for kings and all who are in high places; that we may lead a tranquil and quiet life in all godliness and reverence. ^2

For this is good and acceptable in the sight of [[people/YHVH|God our Savior]]; ^3

who desires all people to be saved and come to full knowledge of the truth. ^4

For there is one [[people/YHVH|God]], and one mediator between God and men, the man [[people/YHVH|Christ Jesus]], ^5

who gave himself as a ransom for all; the testimony in its own times; ^6

to which I was appointed a preacher and an apostle (I am telling the truth in Christ, not lying), a teacher of the Gentiles in faith and truth. ^7

I desire therefore that the men in every place pray, lifting up holy hands without anger and doubting. ^8

In the same way, that women also adorn themselves in decent clothing, with modesty and propriety; not just with braided hair, gold, pearls, or expensive clothing; ^9

but (which becomes women professing godliness) with good works. ^10

Let a woman learn in quietness with all subjection. ^11

But I don't permit a woman to teach, nor to exercise authority over a man, but to be in quietness. ^12

For [[people/Adam|Adam]] was first formed, then [[people/Eve|Eve]]. ^13

[[people/Adam|Adam]] wasn't deceived, but the woman, being deceived, has fallen into disobedience; ^14

but she will be saved through her childbearing, if they continue in faith, love, and sanctification with sobriety. ^15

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