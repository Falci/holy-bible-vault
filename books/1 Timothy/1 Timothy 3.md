---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 3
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
## Chapter 3
This is a faithful saying:  if a man seeks the office of an overseer{or, superintendents, or bishops}, he desires a good work. ^1

The overseer therefore must be without reproach, the husband of one wife, temperate, sensible, modest, hospitable, good at teaching; ^2

not a drinker, not violent, not greedy for money, but gentle, not quarrelsome, not covetous; ^3

one who rules his own house well, having children in subjection with all reverence; ^4

(but if a man doesn't know how to rule his own house, how will he take care of the assembly of [[people/YHVH|God]]?) ^5

not a new convert, lest being puffed up he fall into the same condemnation as [[people/Satan|the devil]]. ^6

Moreover he must have good testimony from those who are outside, to avoid falling into reproach and the snare of [[people/Satan|the devil]]. ^7

Servants{or, Deacons.}, in the same way, must be reverent, not double-tongued, not addicted to much wine, not greedy for money; ^8

holding the mystery of the faith in a pure conscience. ^9

Let them also first be tested; then let them serve{or, serve as deacons} if they are blameless. ^10

Their wives in the same way must be reverent, not slanderers, temperate, faithful in all things. ^11

Let servants{or, deacons} be husbands of one wife, ruling their children and their own houses well. ^12

For those who have served well{or, served well as deacons} gain for themselves a good standing, and great boldness in the faith which is in [[people/YHVH|Christ Jesus]]. ^13

These things I write to you, hoping to come to you shortly; ^14

but if I wait long, that you may know how men ought to behave themselves in the house of [[people/YHVH|God]], which is the assembly of the living God, the pillar and ground of the truth. ^15

Without controversy, the mystery of godliness is great: God was revealed in the flesh, justified in the spirit, seen by angels, preached among the nations, believed on in the world, and received up in glory. ^16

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