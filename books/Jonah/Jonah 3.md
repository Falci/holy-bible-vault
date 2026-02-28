---
type: chapter
book: Jonah 
book_id: 32 
chapter: 3
verses: 10
---
# Jonah 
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
The word of Yahweh came to [[people/Jonah|Jonah]] the second time, saying, ^1

"Arise, go to Nineveh, that great city, and preach to it the message that I give you." ^2

So [[people/Jonah|Jonah]] arose, and went to Nineveh, according to the word of Yahweh.  Now Nineveh was an exceedingly great city, three days' journey across. ^3

[[people/Jonah|Jonah]] began to enter into the city a day's journey, and he cried out, and said, "Yet forty days, and Nineveh shall be overthrown!" ^4

The people of Nineveh believed [[people/YHVH|God]]; and they proclaimed a fast, and put on sackcloth, from the greatest of them even to the least of them. ^5

The news reached the king of Nineveh, and he arose from his throne, and took off his royal robe, covered himself with sackcloth, and sat in ashes. ^6

He made a proclamation and published through Nineveh by the decree of the king and his nobles, saying, "Let neither man nor animal, herd nor flock, taste anything; let them not feed, nor drink water; ^7

but let them be covered with sackcloth, both man and animal, and let them cry mightily to [[people/YHVH|God]].  Yes, let them turn everyone from his evil way, and from the violence that is in his hands. ^8

Who knows whether [[people/YHVH|God]] will not turn and relent, and turn away from his fierce anger, so that we might not perish?" ^9

[[people/YHVH|God]] saw their works, that they turned from their evil way. God relented of the disaster which he said he would do to them, and he didn't do it. ^10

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