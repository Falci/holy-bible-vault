---
type: chapter
book: Colossians 
book_id: 51 
chapter: 2
verses: 23
---
# Colossians 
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
## Chapter 2
For I desire to have you know how greatly I struggle for you, and for those at Laodicea, and for as many as have not seen my face in the flesh; ^1

that their hearts may be comforted, they being knit together in love, and gaining all riches of the full assurance of understanding, that they may know the mystery of [[people/YHVH|God]], both of the Father and of [[people/YHVH|Christ]], ^2

in whom are all the treasures of wisdom and knowledge hidden. ^3

Now this I say that no one may delude you with persuasiveness of speech. ^4

For though I am absent in the flesh, yet am I with you in the spirit, rejoicing and seeing your order, and the steadfastness of your faith in [[people/YHVH|Christ]]. ^5

As therefore you received [[people/YHVH|Christ Jesus]], the [[people/YHVH|Lord]], walk in him, ^6

rooted and built up in him, and established in the faith, even as you were taught, abounding in it in thanksgiving. ^7

Be careful that you don't let anyone rob you through his philosophy and vain deceit, after the tradition of men, after the elements of the world, and not after [[people/YHVH|Christ]]. ^8

For in him all the fullness of the Godhead dwells bodily, ^9

and in him you are made full, who is the head of all principality and power; ^10

in whom you were also circumcised with a circumcision not made with hands, in the putting off of the body of the sins of the flesh, in the circumcision of [[people/YHVH|Christ]]; ^11

having been buried with him in baptism, in which you were also raised with him through faith in the working of [[people/YHVH|God]], who raised him from the dead. ^12

You were dead through your trespasses and the uncircumcision of your flesh.  He made you alive together with him, having forgiven us all our trespasses, ^13

wiping out the handwriting in ordinances which was against us; and he has taken it out of the way, nailing it to the cross; ^14

having stripped the principalities and the powers, he made a show of them openly, triumphing over them in it. ^15

Let no man therefore judge you in eating, or in drinking, or with respect to a feast day or a new moon or a Sabbath day, ^16

which are a shadow of the things to come; but the body is [[people/YHVH|Christ]]'s. ^17

Let no one rob you of your prize by a voluntary humility and worshipping of the angels, dwelling in the things which he has not seen, vainly puffed up by his fleshly mind, ^18

and not holding firmly to the Head, from whom all the body, being supplied and knit together through the joints and ligaments, grows with [[people/YHVH|God]]'s growth. ^19

If you died with [[people/YHVH|Christ]] from the elements of the world, why, as though living in the world, do you subject yourselves to ordinances, ^20

"Don't handle, nor taste, nor touch" ^21

(all of which perish with use), according to the precepts and doctrines of men? ^22

Which things indeed appear like wisdom in self-imposed worship, and humility, and severity to the body; but aren't of any value against the indulgence of the flesh. ^23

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