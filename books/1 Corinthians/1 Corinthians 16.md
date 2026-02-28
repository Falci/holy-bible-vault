---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 16
verses: 24
---
# 1 Corinthians 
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
Now concerning the collection for the saints, as I commanded the assemblies of Galatia, you do likewise. ^1

On the first day of the week, let each one of you save, as he may prosper, that no collections be made when I come. ^2

When I arrive, I will send whoever you approve with letters to carry your gracious gift to Jerusalem. ^3

If it is appropriate for me to go also, they will go with me. ^4

But I will come to you when I have passed through Macedonia, for I am passing through Macedonia. ^5

But with you it may be that I will stay, or even winter, that you may send me on my journey wherever I go. ^6

For I do not wish to see you now in passing, but I hope to stay a while with you, if the [[people/YHVH|Lord]] permits. ^7

But I will stay at Ephesus until Pentecost, ^8

for a great and effective door has opened to me, and there are many adversaries. ^9

Now if [[people/Timothy|Timothy]] comes, see that he is with you without fear, for he does the work of the [[people/YHVH|Lord]], as I also do. ^10

Therefore let no one despise him.  But set him forward on his journey in peace, that he may come to me; for I expect him with the brothers. ^11

Now concerning [[people/Apollos|Apollos]], the brother, I strongly urged him to come to you with the brothers; and it was not at all his desire to come now; but he will come when he has an opportunity. ^12

Watch!  Stand firm in the faith!  Be courageous!  Be strong! ^13

Let all that you do be done in love. ^14

Now I beg you, brothers (you know the house of [[people/Stephanas|Stephanas]], that it is the first fruits of Achaia, and that they have set themselves to serve the saints), ^15

that you also be in subjection to such, and to everyone who helps in the work and labors. ^16

I rejoice at the coming of [[people/Stephanas|Stephanas]], Fortunatus, and [[people/Achaicus|Achaicus]]; for that which was lacking on your part, they supplied. ^17

For they refreshed my spirit and yours.  Therefore acknowledge those who are like that. ^18

The assemblies of Asia greet you.  [[people/Aquila|Aquila]] and Priscilla greet you much in the [[people/YHVH|Lord]], together with the assembly that is in their house. ^19

All the brothers greet you.  Greet one another with a holy kiss. ^20

This greeting is by me, [[people/Saul_2|Paul]], with my own hand. ^21

If any man doesn't love the [[people/YHVH|Lord]] Jesus Christ, let him be accursed{Greek: anathema.}. Come, Lord!{Aramaic: Maranatha!} ^22

The grace of the [[people/YHVH|Lord Jesus]] Christ be with you. ^23

My love to all of you in [[people/YHVH|Christ Jesus]].  Amen. ^24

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