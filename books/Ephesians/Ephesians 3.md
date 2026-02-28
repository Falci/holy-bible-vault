---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 3
verses: 21
---
# Ephesians 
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
For this cause I, [[people/Saul_2|Paul]], am the prisoner of [[people/YHVH|Christ Jesus]] on behalf of you Gentiles, ^1

if it is so that you have heard of the administration of that grace of [[people/YHVH|God]] which was given me toward you; ^2

how that by revelation the mystery was made known to me, as I wrote before in few words, ^3

by which, when you read, you can perceive my understanding in the mystery of [[people/YHVH|Christ]]; ^4

which in other generations was not made known to the children of men, as it has now been revealed to his holy apostles and prophets in the Spirit; ^5

that the Gentiles are fellow heirs, and fellow members of the body, and fellow partakers of his promise in [[people/YHVH|Christ Jesus]] through the Good News, ^6

of which I was made a servant, according to the gift of that grace of [[people/YHVH|God]] which was given me according to the working of his power. ^7

To me, the very least of all saints, was this grace given, to preach to the Gentiles the unsearchable riches of [[people/YHVH|Christ]], ^8

and to make all men see what is the administration{TR reads "fellowship" instead of "administration"} of the mystery which for ages has been hidden in [[people/YHVH|God]], who created all things through Jesus Christ; ^9

to the intent that now through the assembly the manifold wisdom of [[people/YHVH|God]] might be made known to the principalities and the powers in the heavenly places, ^10

according to the eternal purpose which he purposed in [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]]; ^11

in whom we have boldness and access in confidence through our faith in him. ^12

Therefore I ask that you may not lose heart at my troubles for you, which are your glory. ^13

For this cause, I bow my knees to the [[people/YHVH_2|Father]] of our Lord Jesus Christ, ^14

from whom every family in heaven and on earth is named, ^15

that he would grant you, according to the riches of his glory, that you may be strengthened with power through his Spirit in the inward man; ^16

that [[people/YHVH|Christ]] may dwell in your hearts through faith; to the end that you, being rooted and grounded in love, ^17

may be strengthened to comprehend with all the saints what is the breadth and length and height and depth, ^18

and to know [[people/YHVH|Christ]]'s love which surpasses knowledge, that you may be filled with all the fullness of [[people/YHVH|God]]. ^19

Now to him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us, ^20

to him be the glory in the assembly and in [[people/YHVH|Christ Jesus]] to all generations forever and ever.  Amen. ^21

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