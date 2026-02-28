---
type: chapter
book: John 
book_id: 43 
chapter: 17
verses: 26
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
## Chapter 17
[[people/YHVH|Jesus]] said these things, and lifting up his eyes to heaven, he said, "[[people/YHVH_2|Father]], the time has come.  Glorify your [[people/YHVH|Son]], that your Son may also glorify you; ^1

even as you gave him authority over all flesh, he will give eternal life to all whom you have given him. ^2

This is eternal life, that they should know you, the only true [[people/YHVH_2|God]], and him whom you sent, [[people/YHVH|Jesus Christ]]. ^3

I glorified you on the earth.  I have accomplished the work which you have given me to do. ^4

Now, [[people/YHVH_2|Father]], glorify me with your own self with the glory which I had with you before the world existed. ^5

I revealed your name to the people whom you have given me out of the world.  They were yours, and you have given them to me. They have kept your word. ^6

Now they have known that all things whatever you have given me are from you, ^7

for the words which you have given me I have given to them, and they received them, and knew for sure that I came forth from you, and they have believed that you sent me. ^8

I pray for them.  I don't pray for the world, but for those whom you have given me, for they are yours. ^9

All things that are mine are yours, and yours are mine, and I am glorified in them. ^10

I am no more in the world, but these are in the world, and I am coming to you.  [[people/YHVH_2|Holy Father]], keep them through your name which you have given me, that they may be one, even as we are. ^11

While I was with them in the world, I kept them in your name. Those whom you have given me I have kept.  None of them is lost, except the son of destruction, that the Scripture might be fulfilled. ^12

But now I come to you, and I say these things in the world, that they may have my joy made full in themselves. ^13

I have given them your word.  The world hated them, because they are not of the world, even as I am not of the world. ^14

I pray not that you would take them from the world, but that you would keep them from the evil one. ^15

They are not of the world even as I am not of the world. ^16

Sanctify them in your truth.  Your word is truth.{Psalm 119:142} ^17

As you sent me into the world, even so I have sent them into the world. ^18

For their sakes I sanctify myself, that they themselves also may be sanctified in truth. ^19

Not for these only do I pray, but for those also who believe in me through their word, ^20

that they may all be one; even as you, [[people/YHVH_2|Father]], are in me, and I in you, that they also may be one in us; that the world may believe that you sent me. ^21

The glory which you have given me, I have given to them; that they may be one, even as we are one; ^22

I in them, and you in me, that they may be perfected into one; that the world may know that you sent me, and loved them, even as you loved me. ^23

[[people/YHVH_2|Father]], I desire that they also whom you have given me be with me where I am, that they may see my glory, which you have given me, for you loved me before the foundation of the world. ^24

[[people/YHVH_2|Righteous Father]], the world hasn't known you, but I knew you; and these knew that you sent me. ^25

I made known to them your name, and will make it known; that the love with which you loved me may be in them, and I in them." ^26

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