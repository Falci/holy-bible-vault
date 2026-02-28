---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 31
verses: 13
---
# 1 Samuel 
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
## Chapter 31
Now the Philistines fought against Israel:  and the men of Israel fled from before the Philistines, and fell down slain on Mount Gilboa. ^1

The Philistines followed hard on [[people/Saul|Saul]] and on his sons; and the Philistines killed [[people/Jonathan_2|Jonathan]], and [[people/Ishvi_2|Abinadab]], and Malchishua, the sons of Saul. ^2

The battle went sore against [[people/Saul|Saul]], and the archers overtook him; and he was greatly distressed by reason of the archers. ^3

Then said [[people/Saul|Saul]] to his armor bearer, Draw your sword, and thrust me through therewith, lest these uncircumcised come and thrust me through, and abuse me.  But his armor bearer would not; for he was sore afraid.  Therefore Saul took his sword, and fell on it. ^4

When his armor bearer saw that [[people/Saul|Saul]] was dead, he likewise fell on his sword, and died with him. ^5

So [[people/Saul|Saul]] died, and his three sons, and his armor bearer, and all his men, that same day together. ^6

When the men of Israel who were on the other side of the valley, and those who were beyond the Jordan, saw that the men of Israel fled, and that [[people/Saul|Saul]] and his sons were dead, they forsook the cities, and fled; and the Philistines came and lived in them. ^7

It happened on the next day, when the Philistines came to strip the slain, that they found [[people/Saul|Saul]] and his three sons fallen on Mount Gilboa. ^8

They cut off his head, and stripped off his armor, and sent into the land of the Philistines round about, to carry the news to the house of their idols, and to the people. ^9

They put his armor in the house of the Ashtaroth; and they fastened his body to the wall of Beth Shan. ^10

When the inhabitants of Jabesh Gilead heard concerning him that which the Philistines had done to [[people/Saul|Saul]], ^11

all the valiant men arose, and went all night, and took the body of [[people/Saul|Saul]] and the bodies of his sons from the wall of Beth Shan; and they came to Jabesh, and burnt them there. ^12

They took their bones, and buried them under the tamarisk tree in Jabesh, and fasted seven days. ^13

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