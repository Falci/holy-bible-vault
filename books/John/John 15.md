---
type: chapter
book: John 
book_id: 43 
chapter: 15
verses: 27
---
# John 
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
## Chapter 15
"I am the true vine, and my [[people/YHVH_2|Father]] is the farmer. ^1

Every branch in me that doesn't bear fruit, he takes away. Every branch that bears fruit, he prunes, that it may bear more fruit. ^2

You are already pruned clean because of the word which I have spoken to you. ^3

Remain in me, and I in you.  As the branch can't bear fruit by itself, unless it remains in the vine, so neither can you, unless you remain in me. ^4

I am the vine.  You are the branches.  He who remains in me, and I in him, the same bears much fruit, for apart from me you can do nothing. ^5

If a man doesn't remain in me, he is thrown out as a branch, and is withered; and they gather them, throw them into the fire, and they are burned. ^6

If you remain in me, and my words remain in you, you will ask whatever you desire, and it will be done for you. ^7

"In this is my [[people/YHVH_2|Father]] glorified, that you bear much fruit; and so you will be my disciples. ^8

Even as the [[people/YHVH_2|Father]] has loved me, I also have loved you. Remain in my love. ^9

If you keep my commandments, you will remain in my love; even as I have kept my [[people/YHVH_2|Father]]'s commandments, and remain in his love. ^10

I have spoken these things to you, that my joy may remain in you, and that your joy may be made full. ^11

"This is my commandment, that you love one another, even as I have loved you. ^12

Greater love has no one than this, that someone lay down his life for his friends. ^13

You are my friends, if you do whatever I command you. ^14

No longer do I call you servants, for the servant doesn't know what his lord does.  But I have called you friends, for everything that I heard from my [[people/YHVH_2|Father]], I have made known to you. ^15

You didn't choose me, but I chose you, and appointed you, that you should go and bear fruit, and that your fruit should remain; that whatever you will ask of the [[people/YHVH_2|Father]] in my name, he may give it to you. ^16

"I command these things to you, that you may love one another. ^17

If the world hates you, you know that it has hated me before it hated you. ^18

If you were of the world, the world would love its own. But because you are not of the world, since I chose you out of the world, therefore the world hates you. ^19

Remember the word that I said to you:  'A servant is not greater than his lord.'{John 13:16} If they persecuted me, they will also persecute you.  If they kept my word, they will keep yours also. ^20

But all these things will they do to you for my name's sake, because they don't know him who sent me. ^21

If I had not come and spoken to them, they would not have had sin; but now they have no excuse for their sin. ^22

He who hates me, hates my [[people/YHVH_2|Father]] also. ^23

If I hadn't done among them the works which no one else did, they wouldn't have had sin.  But now have they seen and also hated both me and my [[people/YHVH_2|Father]]. ^24

But this happened so that the word may be fulfilled which was written in their law, 'They hated me without a cause.'{Psalms 35:19; 69:4} ^25

"When the Counselor{Greek Parakletos:  Counselor, Helper, Advocate, Intercessor, and Comfortor.} has come, whom I will send to you from the [[people/YHVH_2|Father]], the Spirit of truth, who proceeds from the Father, he will testify about me. ^26

You will also testify, because you have been with me from the beginning. ^27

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