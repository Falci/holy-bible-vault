---
type: chapter
book: 1 Thessalonians 
book_id: 52 
chapter: 3
verses: 13
---
# 1 Thessalonians 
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
Therefore, when we couldn't stand it any longer, we thought it good to be left behind at Athens alone, ^1

and sent [[people/Timothy|Timothy]], our brother and [[people/YHVH|God]]'s servant in the Good News of [[people/YHVH|Christ]], to establish you, and to comfort you concerning your faith; ^2

that no one be moved by these afflictions.  For you know that we are appointed to this task. ^3

For most certainly, when we were with you, we told you beforehand that we are to suffer affliction, even as it happened, and you know. ^4

For this cause I also, when I couldn't stand it any longer, sent that I might know your faith, for fear that by any means the tempter had tempted you, and our labor would have been in vain. ^5

But when [[people/Timothy|Timothy]] came just now to us from you, and brought us glad news of your faith and love, and that you have good memories of us always, longing to see us, even as we also long to see you; ^6

for this cause, brothers, we were comforted over you in all our distress and affliction through your faith. ^7

For now we live, if you stand fast in the [[people/YHVH|Lord]]. ^8

For what thanksgiving can we render again to [[people/YHVH|God]] for you, for all the joy with which we rejoice for your sakes before our God; ^9

night and day praying exceedingly that we may see your face, and may perfect that which is lacking in your faith? ^10

Now may our [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] himself, and our [[people/YHVH|Lord Jesus]] Christ, direct our way to you; ^11

and the [[people/YHVH|Lord]] make you to increase and abound in love one toward another, and toward all men, even as we also do toward you, ^12

to the end he may establish your hearts blameless in holiness before our [[people/YHVH_2|God]] and [[people/YHVH_2|Father]], at the coming of our [[people/YHVH|Lord Jesus]] with all his saints. ^13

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