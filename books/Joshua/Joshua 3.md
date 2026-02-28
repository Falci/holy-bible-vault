---
type: chapter
book: Joshua 
book_id: 6 
chapter: 3
verses: 17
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
## Chapter 3
[[people/Joshua|Joshua]] rose up early in the morning; and they moved from Shittim, and came to the Jordan, he and all the children of [[people/Jacob|Israel]]. They lodged there before they passed over. ^1

It happened after three days, that the officers went through the midst of the camp; ^2

and they commanded the people, saying, "When you see the ark of the covenant of Yahweh your God, and the priests the Levites bearing it, then you shall move from your place, and follow it. ^3

Yet there shall be a space between you and it, about two thousand cubits by measure.  Don't come near to it, that you may know the way by which you must go; for you have not passed this way before." ^4

[[people/Joshua|Joshua]] said to the people, "Sanctify yourselves; for tomorrow Yahweh will do wonders among you." ^5

[[people/Joshua|Joshua]] spoke to the priests, saying, "Take up the ark of the covenant, and pass over before the people." They took up the ark of the covenant, and went before the people. ^6

Yahweh said to [[people/Joshua|Joshua]], "Today I will begin to magnify you in the sight of all Israel, that they may know that as I was with [[people/Moses|Moses]], so I will be with you. ^7

You shall command the priests who bear the ark of the covenant, saying, 'When you come to the brink of the waters of the Jordan, you shall stand still in the Jordan.'" ^8

[[people/Joshua|Joshua]] said to the children of [[people/Jacob|Israel]], "Come here, and hear the words of Yahweh your God." ^9

[[people/Joshua|Joshua]] said, "Hereby you shall know that the living God is among you, and that he will without fail drive the Canaanite, and the Hittite, and the Hivite, and the Perizzite, and the Girgashite, and the Amorite, and the Jebusite out from before you. ^10

Behold, the ark of the covenant of the [[people/YHVH|Lord of all the earth]] passes over before you into the Jordan. ^11

Now therefore take twelve men out of the tribes of [[people/Jacob|Israel]], for every tribe a man. ^12

It shall come to pass, when the soles of the feet of the priests who bear the ark of Yahweh, the [[people/YHVH|Lord of all the earth]], rest in the waters of the Jordan, that the waters of the Jordan will be cut off, even the waters that come down from above; and they shall stand in one heap." ^13

It happened, when the people moved from their tents to pass over the Jordan, the priests who bore the ark of the covenant being before the people, ^14

and when those who bore the ark had come to the Jordan, and the feet of the priests who bore the ark had dipped in the edge of the water (for the Jordan overflows all its banks all the time of harvest), ^15

that the waters which came down from above stood, and rose up in one heap, a great way off, at Adam, the city that is beside Zarethan; and those that went down toward the sea of the Arabah, even the Salt Sea, were wholly cut off. Then the people passed over right against Jericho. ^16

The priests who bore the ark of the covenant of Yahweh stood firm on dry ground in the middle of the Jordan; and all Israel passed over on dry ground, until all the nation had passed completely over the Jordan. ^17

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