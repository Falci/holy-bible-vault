---
type: chapter
book: Psalms 
book_id: 19 
chapter: 51
verses: 19
---
# Psalms 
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
## Chapter 51
<<For the Chief Musician.  A Psalm by David, when Nathan the prophet came to him, after he had gone in to Bathsheba.>> Have mercy on me, [[people/YHVH|God]], according to your loving kindness. According to the multitude of your tender mercies, blot out my transgressions. ^1

Wash me thoroughly from my iniquity.  Cleanse me from my sin. ^2

For I know my transgressions.  My sin is constantly before me. ^3

Against you, and you only, have I sinned, and done that which is evil in your sight; that you may be proved right when you speak, and justified when you judge. ^4

Behold, I was brought forth in iniquity.  In sin my mother conceived me. ^5

Behold, you desire truth in the inward parts.  You teach me wisdom in the inmost place. ^6

Purify me with hyssop, and I will be clean.  Wash me, and I will be whiter than snow. ^7

Let me hear joy and gladness, That the bones which you have broken may rejoice. ^8

Hide your face from my sins, and blot out all of my iniquities. ^9

Create in me a clean heart, O [[people/YHVH|God]].  Renew a right spirit within me. ^10

Don't throw me from your presence, and don't take your holy Spirit from me. ^11

Restore to me the joy of your salvation.  Uphold me with a willing spirit. ^12

Then I will teach transgressors your ways.  Sinners shall be converted to you. ^13

Deliver me from bloodguiltiness, O [[people/YHVH|God]], the [[people/YHVH|God of my salvation]]. My tongue shall sing aloud of your righteousness. ^14

[[people/YHVH|Lord]], open my lips.  My mouth shall declare your praise. ^15

For you don't delight in sacrifice, or else I would give it. You have no pleasure in burnt offering. ^16

The sacrifices of [[people/YHVH|God]] are a broken spirit.  A broken and contrite heart, O God, you will not despise. ^17

Do well in your good pleasure to Zion.  Build the walls of Jerusalem. ^18

Then you will delight in the sacrifices of righteousness, in burnt offerings and in whole burnt offerings. Then they will offer bulls on your altar. ^19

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