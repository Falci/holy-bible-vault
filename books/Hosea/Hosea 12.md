---
type: chapter
book: Hosea 
book_id: 28 
chapter: 12
verses: 14
---
# Hosea 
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
## Chapter 12
Ephraim feeds on wind, and chases the east wind. He continually multiplies lies and desolation.  They make a covenant with Assyria, and oil is carried into Egypt. ^1

Yahweh also has a controversy with Judah, and will punish Jacob according to his ways; according to his deeds he will repay him. ^2

In the womb he took his brother by the heel; and in his manhood he contended with [[people/YHVH|God]]. ^3

Indeed, he struggled with the angel, and prevailed; he wept, and made supplication to him.  He found him at Bethel, and there he spoke with us, ^4

even Yahweh, the God of Armies; Yahweh is his name of renown! ^5

Therefore turn to your [[people/YHVH|God]].  Keep kindness and justice, and wait continually for your God. ^6

A merchant has dishonest scales in his hand.  He loves to defraud. ^7

Ephraim said, "Surely I have become rich, I have found myself wealth. In all my wealth they won't find in me any iniquity that is sin." ^8

"But I am Yahweh your God from the land of Egypt. I will yet again make you dwell in tents, as in the days of the solemn feast. ^9

I have also spoken to the prophets, and I have multiplied visions; and by the ministry of the prophets I have used parables. ^10

If Gilead is wicked, surely they are worthless.  In Gilgal they sacrifice bulls.  Indeed, their altars are like heaps in the furrows of the field. ^11

[[people/Jacob|Jacob]] fled into the country of [[people/Aram_2|Aram]], and [[people/Jacob|Israel]] served to get a wife, and for a wife he tended flocks and herds. ^12

By a prophet Yahweh brought [[people/Jacob|Israel]] up out of Egypt, and by a prophet he was preserved. ^13

Ephraim has bitterly provoked anger.  Therefore his blood will be left on him, and his [[people/YHVH|Lord]] will repay his contempt. ^14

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