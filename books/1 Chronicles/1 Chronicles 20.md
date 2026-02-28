---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 20
verses: 8
---
# 1 Chronicles 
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
## Chapter 20
It happened, at the time of the return of the year, at the time when kings go out [to battle], that [[people/Joab|Joab]] led forth the army, and wasted the country of the children of [[people/Ben-ammi|Ammon]], and came and besieged Rabbah.  But [[people/David|David]] stayed at Jerusalem. Joab struck Rabbah, and overthrew it. ^1

[[people/David|David]] took the crown of their king from off his head, and found it to weigh a talent of gold, and there were precious stones in it; and it was set on David's head: and he brought forth the spoil of the city, exceeding much. ^2

He brought forth the people who were therein, and cut [them] with saws, and with harrows of iron, and with axes. Thus did [[people/David|David]] to all the cities of the children of [[people/Ben-ammi|Ammon]]. David and all the people returned to Jerusalem. ^3

It happened after this, that there arose war at Gezer with the Philistines:  then [[people/Sibbecai|Sibbecai]] the Hushathite killed [[people/Saph|Sippai]], of the sons of the giant; and they were subdued. ^4

There was again war with the Philistines; and [[people/Elhanan|Elhanan]] the son of [[people/Jaare-oregim|Jair]] killed [[people/Lahmi|Lahmi]] the brother of [[people/Goliath|Goliath]] the Gittite, the staff of whose spear was like a weaver's beam. ^5

There was again war at Gath, where was a man of great stature, whose fingers and toes were twenty-four, six [on each hand], and six [on each foot]; and he also was born to the giant. ^6

When he defied Israel, [[people/Jonathan_4|Jonathan]] the son of Shimea [[people/David|David]]'s brother killed him. ^7

These were born to the giant in Gath; and they fell by the hand of [[people/David|David]], and by the hand of his servants. ^8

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