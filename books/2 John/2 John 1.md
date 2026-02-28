---
type: chapter
book: 2 John 
book_id: 63 
chapter: 1
verses: 13
---
# 2 John 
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
## Chapter 1
The elder, to the chosen lady and her children, whom I love in truth; and not I only, but also all those who know the truth; ^1

for the truth's sake, which remains in us, and it will be with us forever: ^2

Grace, mercy, and peace will be with us, from God the [[people/YHVH_2|Father]], and from the Lord [[people/YHVH|Jesus Christ]], the [[people/YHVH|Son]] of the Father, in truth and love. ^3

I rejoice greatly that I have found some of your children walking in truth, even as we have been commanded by the [[people/YHVH_2|Father]]. ^4

Now I beg you, dear lady, not as though I wrote to you a new commandment, but that which we had from the beginning, that we love one another. ^5

This is love, that we should walk according to his commandments. This is the commandment, even as you heard from the beginning, that you should walk in it. ^6

For many deceivers have gone out into the world, those who don't confess that [[people/YHVH|Jesus Christ]] came in the flesh. This is the deceiver and the [[people/Antichrist|Antichrist]]. ^7

Watch yourselves, that we don't lose the things which we have accomplished, but that we receive a full reward. ^8

Whoever transgresses and doesn't remain in the teaching of [[people/YHVH|Christ]], doesn't have [[people/YHVH_2|God]].  He who remains in the teaching, the same has both the [[people/YHVH_2|Father]] and the [[people/YHVH|Son]]. ^9

If anyone comes to you, and doesn't bring this teaching, don't receive him into your house, and don't welcome him, ^10

for he who welcomes him participates in his evil works. ^11

Having many things to write to you, I don't want to do so with paper and ink, but I hope to come to you, and to speak face to face, that our joy may be made full. ^12

The children of your chosen sister greet you.  Amen. ^13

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