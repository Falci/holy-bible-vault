---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 18
verses: 24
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
## Chapter 18
An unfriendly man pursues selfishness, and defies all sound judgment. ^1

A fool has no delight in understanding, but only in revealing his own opinion. ^2

When wickedness comes, contempt also comes, and with shame comes disgrace. ^3

The words of a man's mouth are like deep waters. The fountain of wisdom is like a flowing brook. ^4

To be partial to the faces of the wicked is not good, nor to deprive the innocent of justice. ^5

A fool's lips come into strife, and his mouth invites beatings. ^6

A fool's mouth is his destruction, and his lips are a snare to his soul. ^7

The words of a gossip are like dainty morsels:  they go down into a person's innermost parts. ^8

One who is slack in his work is brother to him who is a master of destruction. ^9

The name of Yahweh is a strong tower:  the righteous run to him, and are safe. ^10

The rich man's wealth is his strong city, like an unscalable wall in his own imagination. ^11

Before destruction the heart of man is proud, but before honor is humility. ^12

He who gives answer before he hears, that is folly and shame to him. ^13

A man's spirit will sustain him in sickness, but a crushed spirit, who can bear? ^14

The heart of the discerning gets knowledge.  The ear of the wise seeks knowledge. ^15

A man's gift makes room for him, and brings him before great men. ^16

He who pleads his cause first seems right; until another comes and questions him. ^17

The lot settles disputes, and keeps strong ones apart. ^18

A brother offended is more difficult than a fortified city; and disputes are like the bars of a castle. ^19

A man's stomach is filled with the fruit of his mouth. With the harvest of his lips he is satisfied. ^20

Death and life are in the power of the tongue; those who love it will eat its fruit. ^21

Whoever finds a wife finds a good thing, and obtains favor of Yahweh. ^22

The poor plead for mercy, but the rich answer harshly. ^23

A man of many companions may be ruined, but there is a friend who sticks closer than a brother. ^24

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