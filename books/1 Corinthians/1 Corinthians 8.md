---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 8
verses: 13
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
## Chapter 8
Now concerning things sacrificed to idols:  We know that we all have knowledge.  Knowledge puffs up, but love builds up. ^1

But if anyone thinks that he knows anything, he doesn't yet know as he ought to know. ^2

But if anyone loves [[people/YHVH|God]], the same is known by him. ^3

Therefore concerning the eating of things sacrificed to idols, we know that no idol is anything in the world, and that there is no other [[people/YHVH|God]] but one. ^4

For though there are things that are called "gods," whether in the heavens or on earth; as there are many "gods" and many "lords;" ^5

yet to us there is one [[people/YHVH_2|God]], the [[people/YHVH_2|Father]], of whom are all things, and we for him; and one [[people/YHVH|Lord]], [[people/YHVH|Jesus Christ]], through whom are all things, and we live through him. ^6

However, that knowledge isn't in all men.  But some, with consciousness of the idol until now, eat as of a thing sacrificed to an idol, and their conscience, being weak, is defiled. ^7

But food will not commend us to [[people/YHVH|God]].  For neither, if we don't eat, are we the worse; nor, if we eat, are we the better. ^8

But be careful that by no means does this liberty of yours become a stumbling block to the weak. ^9

For if a man sees you who have knowledge sitting in an idol's temple, won't his conscience, if he is weak, be emboldened to eat things sacrificed to idols? ^10

And through your knowledge, he who is weak perishes, the brother for whose sake [[people/YHVH|Christ]] died. ^11

Thus, sinning against the brothers, and wounding their conscience when it is weak, you sin against [[people/YHVH|Christ]]. ^12

Therefore, if food causes my brother to stumble, I will eat no meat forevermore, that I don't cause my brother to stumble. ^13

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