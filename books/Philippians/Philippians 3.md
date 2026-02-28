---
type: chapter
book: Philippians 
book_id: 50 
chapter: 3
verses: 21
---
# Philippians 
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
Finally, my brothers, rejoice in the [[people/YHVH|Lord]].  To write the same things to you, to me indeed is not tiresome, but for you it is safe. ^1

Beware of the dogs, beware of the evil workers, beware of the false circumcision. ^2

For we are the circumcision, who worship [[people/YHVH|God]] in the Spirit, and rejoice in [[people/YHVH|Christ Jesus]], and have no confidence in the flesh; ^3

though I myself might have confidence even in the flesh. If any other man thinks that he has confidence in the flesh, I yet more: ^4

circumcised the eighth day, of the stock of [[people/Jacob|Israel]], of the tribe of [[people/Benjamin|Benjamin]], a Hebrew of Hebrews; concerning the law, a Pharisee; ^5

concerning zeal, persecuting the assembly; concerning the righteousness which is in the law, found blameless. ^6

However, what things were gain to me, these have I counted loss for [[people/YHVH|Christ]]. ^7

Yes most certainly, and I count all things to be loss for the excellency of the knowledge of [[people/YHVH|Christ]] Jesus, my [[people/YHVH|Lord]], for whom I suffered the loss of all things, and count them nothing but refuse, that I may gain Christ ^8

and be found in him, not having a righteousness of my own, that which is of the law, but that which is through faith in [[people/YHVH|Christ]], the righteousness which is from [[people/YHVH|God]] by faith; ^9

that I may know him, and the power of his resurrection, and the fellowship of his sufferings, becoming conformed to his death; ^10

if by any means I may attain to the resurrection from the dead. ^11

Not that I have already obtained, or am already made perfect; but I press on, if it is so that I may take hold of that for which also I was taken hold of by [[people/YHVH|Christ Jesus]]. ^12

Brothers, I don't regard myself as yet having taken hold, but one thing I do.  Forgetting the things which are behind, and stretching forward to the things which are before, ^13

I press on toward the goal for the prize of the high calling of [[people/YHVH|God]] in [[people/YHVH|Christ Jesus]]. ^14

Let us therefore, as many as are perfect, think this way. If in anything you think otherwise, [[people/YHVH|God]] will also reveal that to you. ^15

Nevertheless, to the extent that we have already attained, let us walk by the same rule.  Let us be of the same mind. ^16

Brothers, be imitators together of me, and note those who walk this way, even as you have us for an example. ^17

For many walk, of whom I told you often, and now tell you even weeping, as the enemies of the cross of [[people/YHVH|Christ]], ^18

whose end is destruction, whose god is the belly, and whose glory is in their shame, who think about earthly things. ^19

For our citizenship is in heaven, from where we also wait for a [[people/YHVH|Savior]], the [[people/YHVH|Lord Jesus Christ]]; ^20

who will change the body of our humiliation to be conformed to the body of his glory, according to the working by which he is able even to subject all things to himself. ^21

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