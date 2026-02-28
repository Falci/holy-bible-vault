---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 1
verses: 23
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
## Chapter 1
[[people/Saul_2|Paul]], an apostle of [[people/YHVH|Christ Jesus]] through the will of [[people/YHVH|God]], to the saints who are at Ephesus, and the faithful in Christ Jesus: ^1

Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^2

Blessed be the [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] of our Lord Jesus [[people/YHVH|Christ]], who has blessed us with every spiritual blessing in the heavenly places in Christ; ^3

even as he chose us in him before the foundation of the world, that we would be holy and without blemish before him in love; ^4

having predestined us for adoption as children through [[people/YHVH|Jesus Christ]] to himself, according to the good pleasure of his desire, ^5

to the praise of the glory of his grace, by which he freely bestowed favor on us in the Beloved, ^6

in whom we have our redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace, ^7

which he made to abound toward us in all wisdom and prudence, ^8

making known to us the mystery of his will, according to his good pleasure which he purposed in him ^9

to an administration of the fullness of the times, to sum up all things in [[people/YHVH|Christ]], the things in the heavens, and the things on the earth, in him; ^10

in whom also we were assigned an inheritance, having been foreordained according to the purpose of him who works all things after the counsel of his will; ^11

to the end that we should be to the praise of his glory, we who had before hoped in [[people/YHVH|Christ]]: ^12

in whom you also, having heard the word of the truth, the Good News of your salvation,--in whom, having also believed, you were sealed with the Holy Spirit of promise, ^13

who is a pledge of our inheritance, to the redemption of God's own possession, to the praise of his glory. ^14

For this cause I also, having heard of the faith in the [[people/YHVH|Lord Jesus]] which is among you, and the love which you have toward all the saints, ^15

don't cease to give thanks for you, making mention of you in my prayers, ^16

that the [[people/YHVH_2|God]] of our [[people/YHVH|Lord Jesus Christ]], the Father of glory, may give to you a spirit of wisdom and revelation in the knowledge of him; ^17

having the eyes of your hearts{TR reads "understanding" instead of "hearts"} enlightened, that you may know what is the hope of his calling, and what are the riches of the glory of his inheritance in the saints, ^18

and what is the exceeding greatness of his power toward us who believe, according to that working of the strength of his might ^19

which he worked in [[people/YHVH|Christ]], when he raised him from the dead, and made him to sit at his right hand in the heavenly places, ^20

far above all rule, and authority, and power, and dominion, and every name that is named, not only in this age, but also in that which is to come. ^21

He put all things in subjection under his feet, and gave him to be head over all things for the assembly, ^22

which is his body, the fullness of him who fills all in all. ^23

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