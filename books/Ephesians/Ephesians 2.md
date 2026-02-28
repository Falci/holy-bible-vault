---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 2
verses: 22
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
## Chapter 2
You were made alive when you were dead in transgressions and sins, ^1

in which you once walked according to the course of this world, according to the prince of the powers of the air, the spirit who now works in the children of disobedience; ^2

among whom we also all once lived in the lust of our flesh, doing the desires of the flesh and of the mind, and were by nature children of wrath, even as the rest. ^3

But [[people/YHVH|God]], being rich in mercy, for his great love with which he loved us, ^4

even when we were dead through our trespasses, made us alive together with [[people/YHVH|Christ]] (by grace you have been saved), ^5

and raised us up with him, and made us to sit with him in the heavenly places in [[people/YHVH|Christ Jesus]], ^6

that in the ages to come he might show the exceeding riches of his grace in kindness toward us in [[people/YHVH|Christ Jesus]]; ^7

for by grace you have been saved through faith, and that not of yourselves; it is the gift of [[people/YHVH|God]], ^8

not of works, that no one would boast. ^9

For we are his workmanship, created in [[people/YHVH|Christ Jesus]] for good works, which [[people/YHVH|God]] prepared before that we would walk in them. ^10

Therefore remember that once you, the Gentiles in the flesh, who are called "uncircumcision" by that which is called "circumcision," (in the flesh, made by hands); ^11

that you were at that time separate from [[people/YHVH|Christ]], alienated from the commonwealth of Israel, and strangers from the covenants of the promise, having no hope and without [[people/YHVH|God]] in the world. ^12

But now in [[people/YHVH|Christ]] Jesus you who once were far off are made near in the blood of Christ. ^13

For he is our peace, who made both one, and broke down the middle wall of partition, ^14

having abolished in the flesh the hostility, the law of commandments contained in ordinances, that he might create in himself one new man of the two, making peace; ^15

and might reconcile them both in one body to [[people/YHVH|God]] through the cross, having killed the hostility thereby. ^16

He came and preached peace to you who were far off and to those who were near. ^17

For through him we both have our access in one Spirit to the [[people/YHVH_2|Father]]. ^18

So then you are no longer strangers and foreigners, but you are fellow citizens with the saints, and of the household of [[people/YHVH|God]], ^19

being built on the foundation of the apostles and prophets, [[people/YHVH|Christ Jesus]] himself being the chief cornerstone; ^20

in whom the whole building, fitted together, grows into a holy temple in the [[people/YHVH|Lord]]; ^21

in whom you also are built together for a habitation of [[people/YHVH|God]] in the Spirit. ^22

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