---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 5
verses: 14
---
# Hebrews 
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
## Chapter 5
For every high priest, being taken from among men, is appointed for men in things pertaining to [[people/YHVH|God]], that he may offer both gifts and sacrifices for sins. ^1

The high priest can deal gently with those who are ignorant and going astray, because he himself is also surrounded with weakness. ^2

Because of this, he must offer sacrifices for sins for the people, as well as for himself. ^3

Nobody takes this honor on himself, but he is called by [[people/YHVH|God]], just like [[people/Aaron|Aaron]] was. ^4

So also [[people/YHVH|Christ]] didn't glorify himself to be made a high priest, but it was he who said to him, "You are my [[people/YHVH|Son]]. Today I have become your father."{Psalm 2:7} ^5

As he says also in another place, "You are a priest forever, after the order of [[people/Melchizedek|Melchizedek]]."{Psalm 110:4} ^6

He, in the days of his flesh, having offered up prayers and petitions with strong crying and tears to him who was able to save him from death, and having been heard for his godly fear, ^7

though he was a [[people/YHVH|Son]], yet learned obedience by the things which he suffered. ^8

Having been made perfect, he became to all of those who obey him the author of eternal salvation, ^9

named by [[people/YHVH_2|God]] a high priest after the order of [[people/Melchizedek|Melchizedek]]. ^10

About him we have many words to say, and hard to interpret, seeing you have become dull of hearing. ^11

For when by reason of the time you ought to be teachers, you again need to have someone teach you the rudiments of the first principles of the oracles of [[people/YHVH|God]]. You have come to need milk, and not solid food. ^12

For everyone who lives on milk is not experienced in the word of righteousness, for he is a baby. ^13

But solid food is for those who are full grown, who by reason of use have their senses exercised to discern good and evil. ^14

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