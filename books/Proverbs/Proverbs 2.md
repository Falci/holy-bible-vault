---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 2
verses: 22
---
# Proverbs 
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
My son, if you will receive my words, and store up my commandments within you; ^1

So as to turn your ear to wisdom, and apply your heart to understanding; ^2

Yes, if you call out for discernment, and lift up your voice for understanding; ^3

If you seek her as silver, and search for her as for hidden treasures: ^4

then you will understand the fear of Yahweh, and find the knowledge of [[people/YHVH|God]]. ^5

For Yahweh gives wisdom.  Out of his mouth comes knowledge and understanding. ^6

He lays up sound wisdom for the upright.  He is a shield to those who walk in integrity; ^7

that he may guard the paths of justice, and preserve the way of his saints. ^8

Then you will understand righteousness and justice, equity and every good path. ^9

For wisdom will enter into your heart.  Knowledge will be pleasant to your soul. ^10

Discretion will watch over you.  Understanding will keep you, ^11

to deliver you from the way of evil, from the men who speak perverse things; ^12

who forsake the paths of uprightness, to walk in the ways of darkness; ^13

who rejoice to do evil, and delight in the perverseness of evil; ^14

who are crooked in their ways, and wayward in their paths: ^15

To deliver you from the strange woman, even from the foreigner who flatters with her words; ^16

who forsakes the friend of her youth, and forgets the covenant of her [[people/YHVH|God]]: ^17

for her house leads down to death, her paths to the dead. ^18

None who go to her return again, neither do they attain to the paths of life: ^19

that you may walk in the way of good men, and keep the paths of the righteous. ^20

For the upright will dwell in the land.  The perfect will remain in it. ^21

But the wicked will be cut off from the land.  The treacherous will be rooted out of it. ^22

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