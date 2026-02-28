---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 10
verses: 14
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
## Chapter 10
Now the Philistines fought against Israel:  and the men of Israel fled from before the Philistines, and fell down slain on Mount Gilboa. ^1

The Philistines followed hard after [[people/Saul|Saul]] and after his sons; and the Philistines killed [[people/Jonathan_2|Jonathan]], and [[people/Ishvi_2|Abinadab]], and Malchishua, the sons of Saul. ^2

The battle went sore against [[people/Saul|Saul]], and the archers overtook him; and he was distressed by reason of the archers. ^3

Then said [[people/Saul|Saul]] to his armor bearer, Draw your sword, and thrust me through therewith, lest these uncircumcised come and abuse me. But his armor bearer would not; for he was sore afraid. Therefore Saul took his sword, and fell on it. ^4

When his armor bearer saw that [[people/Saul|Saul]] was dead, he likewise fell on his sword, and died. ^5

So [[people/Saul|Saul]] died, and his three sons; and all his house died together. ^6

When all the men of Israel who were in the valley saw that they fled, and that [[people/Saul|Saul]] and his sons were dead, they forsook their cities, and fled; and the Philistines came and lived in them. ^7

It happened on the next day, when the Philistines came to strip the slain, that they found [[people/Saul|Saul]] and his sons fallen on Mount Gilboa. ^8

They stripped him, and took his head, and his armor, and sent into the land of the Philistines round about, to carry the news to their idols, and to the people. ^9

They put his armor in the house of their gods, and fastened his head in the house of Dagon. ^10

When all Jabesh Gilead heard all that the Philistines had done to [[people/Saul|Saul]], ^11

all the valiant men arose, and took away the body of [[people/Saul|Saul]], and the bodies of his sons, and brought them to Jabesh, and buried their bones under the oak in Jabesh, and fasted seven days. ^12

So [[people/Saul|Saul]] died for his trespass which he committed against Yahweh, because of the word of Yahweh, which he didn't keep; and also because he asked counsel of one who had a familiar spirit, to inquire [thereby], ^13

and didn't inquire of Yahweh:  therefore he killed him, and turned the kingdom to [[people/David|David]] the son of [[people/Jesse|Jesse]]. ^14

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