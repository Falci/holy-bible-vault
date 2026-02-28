---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 8
verses: 24
---
# 2 Corinthians 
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
## Chapter 8
Moreover, brothers, we make known to you the grace of [[people/YHVH|God]] which has been given in the assemblies of Macedonia; ^1

how that in much proof of affliction the abundance of their joy and their deep poverty abounded to the riches of their liberality. ^2

For according to their power, I testify, yes and beyond their power, they gave of their own accord, ^3

begging us with much entreaty to receive this grace and the fellowship in the service to the saints. ^4

This was not as we had hoped, but first they gave their own selves to the [[people/YHVH|Lord]], and to us through the will of [[people/YHVH|God]]. ^5

So we urged [[people/Titus|Titus]], that as he made a beginning before, so he would also complete in you this grace. ^6

But as you abound in everything, in faith, utterance, knowledge, all earnestness, and in your love to us, see that you also abound in this grace. ^7

I speak not by way of commandment, but as proving through the earnestness of others the sincerity also of your love. ^8

For you know the grace of our [[people/YHVH|Lord Jesus Christ]], that, though he was rich, yet for your sakes he became poor, that you through his poverty might become rich. ^9

I give a judgment in this:  for this is expedient for you, who were the first to start a year ago, not only to do, but also to be willing. ^10

But now complete the doing also, that as there was the readiness to be willing, so there may be the completion also out of your ability. ^11

For if the readiness is there, it is acceptable according to what you have, not according to what you don't have. ^12

For this is not that others may be eased and you distressed, ^13

but for equality.  Your abundance at this present time supplies their lack, that their abundance also may become a supply for your lack; that there may be equality. ^14

As it is written, "He who gathered much had nothing left over, and he who gathered little had no lack."{Exodus 16:8} ^15

But thanks be to [[people/YHVH|God]], who puts the same earnest care for you into the heart of [[people/Titus|Titus]]. ^16

For he indeed accepted our exhortation, but being himself very earnest, he went out to you of his own accord. ^17

We have sent together with him the brother whose praise in the Good News is known through all the assemblies. ^18

Not only so, but who was also appointed by the assemblies to travel with us in this grace, which is served by us to the glory of the [[people/YHVH|Lord]] himself, and to show our readiness. ^19

We are avoiding this, that any man should blame us concerning this abundance which is administered by us. ^20

Having regard for honorable things, not only in the sight of the [[people/YHVH|Lord]], but also in the sight of men. ^21

We have sent with them our brother, whom we have many times proved earnest in many things, but now much more earnest, by reason of the great confidence which he has in you. ^22

As for [[people/Titus|Titus]], he is my partner and fellow worker for you. As for our brothers, they are the apostles of the assemblies, the glory of [[people/YHVH|Christ]]. ^23

Therefore show the proof of your love to them in front of the assemblies, and of our boasting on your behalf. ^24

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