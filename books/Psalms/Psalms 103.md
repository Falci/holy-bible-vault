---
type: chapter
book: Psalms 
book_id: 19 
chapter: 103
verses: 22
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
## Chapter 103
<<By David.>> Praise Yahweh, my soul!  All that is within me, praise his holy name! ^1

Praise Yahweh, my soul, and don't forget all his benefits; ^2

who forgives all your sins; who heals all your diseases; ^3

who redeems your life from destruction; who crowns you with loving kindness and tender mercies; ^4

who satisfies your desire with good things, so that your youth is renewed like the eagle's. ^5

Yahweh executes righteous acts, and justice for all who are oppressed. ^6

He made known his ways to [[people/Moses|Moses]], his deeds to the children of [[people/Jacob|Israel]]. ^7

Yahweh is merciful and gracious, slow to anger, and abundant in loving kindness. ^8

He will not always accuse; neither will he stay angry forever. ^9

He has not dealt with us according to our sins, nor repaid us for our iniquities. ^10

For as the heavens are high above the earth, so great is his loving kindness toward those who fear him. ^11

As far as the east is from the west, so far has he removed our transgressions from us. ^12

Like a father has compassion on his children, so Yahweh has compassion on those who fear him. ^13

For he knows how we are made.  He remembers that we are dust. ^14

As for man, his days are like grass.  As a flower of the field, so he flourishes. ^15

For the wind passes over it, and it is gone.  Its place remembers it no more. ^16

But Yahweh's loving kindness is from everlasting to everlasting with those who fear him, his righteousness to children's children; ^17

to those who keep his covenant, to those who remember to obey his precepts. ^18

Yahweh has established his throne in the heavens. His kingdom rules over all. ^19

Praise Yahweh, you angels of his, who are mighty in strength, who fulfill his word, obeying the voice of his word. ^20

Praise Yahweh, all you armies of his, you servants of his, who do his pleasure. ^21

Praise Yahweh, all you works of his, in all places of his dominion. Praise Yahweh, my soul! ^22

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