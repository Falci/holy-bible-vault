---
type: chapter
book: Psalms 
book_id: 19 
chapter: 147
verses: 20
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
## Chapter 147
Praise Yah, for it is good to sing praises to our [[people/YHVH|God]]; for it is pleasant and fitting to praise him. ^1

Yahweh builds up Jerusalem.  He gathers together the outcasts of Israel. ^2

He heals the broken in heart, and binds up their wounds. ^3

He counts the number of the stars.  He calls them all by their names. ^4

Great is our [[people/YHVH|Lord]], and mighty in power.  His understanding is infinite. ^5

Yahweh upholds the humble.  He brings the wicked down to the ground. ^6

Sing to Yahweh with thanksgiving.  Sing praises on the harp to our [[people/YHVH|God]], ^7

who covers the sky with clouds, who prepares rain for the earth, who makes grass grow on the mountains. ^8

He provides food for the livestock, and for the young ravens when they call. ^9

He doesn't delight in the strength of the horse. He takes no pleasure in the legs of a man. ^10

Yahweh takes pleasure in those who fear him, in those who hope in his loving kindness. ^11

Praise Yahweh, Jerusalem!  Praise your God, Zion! ^12

For he has strengthened the bars of your gates. He has blessed your children within you. ^13

He makes peace in your borders.  He fills you with the finest of the wheat. ^14

He sends out his commandment to the earth.  His word runs very swiftly. ^15

He gives snow like wool, and scatters frost like ashes. ^16

He hurls down his hail like pebbles.  Who can stand before his cold? ^17

He sends out his word, and melts them.  He causes his wind to blow, and the waters flow. ^18

He shows his word to [[people/Jacob|Jacob]]; his statutes and his ordinances to [[people/Jacob|Israel]]. ^19

He has not done this for just any nation.  They don't know his ordinances.  Praise Yah! ^20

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