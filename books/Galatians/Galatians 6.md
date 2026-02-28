---
type: chapter
book: Galatians 
book_id: 48 
chapter: 6
verses: 18
---
# Galatians 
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
## Chapter 6
Brothers, even if a man is caught in some fault, you who are spiritual must restore such a one in a spirit of gentleness; looking to yourself so that you also aren't tempted. ^1

Bear one another's burdens, and so fulfill the law of [[people/YHVH|Christ]]. ^2

For if a man thinks himself to be something when he is nothing, he deceives himself. ^3

But let each man test his own work, and then he will take pride in himself and not in his neighbor. ^4

For each man will bear his own burden. ^5

But let him who is taught in the word share all good things with him who teaches. ^6

Don't be deceived.  [[people/YHVH|God]] is not mocked, for whatever a man sows, that he will also reap. ^7

For he who sows to his own flesh will from the flesh reap corruption. But he who sows to the Spirit will from the Spirit reap eternal life. ^8

Let us not be weary in doing good, for we will reap in due season, if we don't give up. ^9

So then, as we have opportunity, let's do what is good toward all men, and especially toward those who are of the household of the faith. ^10

See with what large letters I write to you with my own hand. ^11

As many as desire to look good in the flesh, they compel you to be circumcised; only that they may not be persecuted for the cross of [[people/YHVH|Christ]]. ^12

For even they who receive circumcision don't keep the law themselves, but they desire to have you circumcised, that they may boast in your flesh. ^13

But far be it from me to boast, except in the cross of our [[people/YHVH|Lord Jesus Christ]], through which the world has been crucified to me, and I to the world. ^14

For in Christ Jesus neither is circumcision anything, nor uncircumcision, but a new creation. ^15

As many as walk by this rule, peace and mercy be on them, and on [[people/YHVH|God]]'s Israel. ^16

From now on, let no one cause me any trouble, for I bear the marks of the Lord [[people/YHVH|Jesus]] branded on my body. ^17

The grace of our [[people/YHVH|Lord Jesus Christ]] be with your spirit, brothers.  Amen. ^18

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