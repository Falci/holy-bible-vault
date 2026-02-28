---
type: chapter
book: Joshua 
book_id: 6 
chapter: 16
verses: 10
---
# Joshua 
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
## Chapter 16
The lot came out for the children of [[people/Joseph|Joseph]] from the Jordan at Jericho, at the waters of Jericho on the east, even the wilderness, going up from Jericho through the hill country to Bethel; ^1

and it went out from Bethel to Luz, and passed along to the border of the Archites to Ataroth; ^2

and it went down westward to the border of the Japhletites, to the border of Beth Horon the lower, even to Gezer; and the goings out of it were at the sea. ^3

The children of [[people/Joseph|Joseph]], Manasseh and Ephraim, took their inheritance. ^4

The border of the children of [[people/Ephraim|Ephraim]] according to their families was [thus]: the border of their inheritance eastward was Ataroth Addar, to Beth Horon the upper; ^5

and the border went out westward at Michmethath on the north; and the border turned about eastward to Taanath Shiloh, and passed along it on the east of Janoah; ^6

and it went down from Janoah to Ataroth, and to Naarah, and reached to Jericho, and went out at the Jordan. ^7

From Tappuah the border went along westward to the brook of Kanah; and the goings out of it were at the sea. This is the inheritance of the tribe of the children of [[people/Ephraim|Ephraim]] according to their families; ^8

together with the cities which were set apart for the children of [[people/Ephraim|Ephraim]] in the midst of the inheritance of the children of [[people/Manasseh|Manasseh]], all the cities with their villages. ^9

They didn't drive out the Canaanites who lived in Gezer: but the Canaanites dwell in the midst of Ephraim to this day, and are become servants to do forced labor. ^10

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