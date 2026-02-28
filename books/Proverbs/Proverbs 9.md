---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 9
verses: 18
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
## Chapter 9
Wisdom has built her house.  She has carved out her seven pillars. ^1

She has prepared her meat.  She has mixed her wine. She has also set her table. ^2

She has sent out her maidens.  She cries from the highest places of the city: ^3

"Whoever is simple, let him turn in here!"  As for him who is void of understanding, she says to him, ^4

"Come, eat some of my bread, Drink some of the wine which I have mixed! ^5

Leave your simple ways, and live.  Walk in the way of understanding." ^6

He who corrects a mocker invites insult.  He who reproves a wicked man invites abuse. ^7

Don't reprove a scoffer, lest he hate you.  Reprove a wise man, and he will love you. ^8

Instruct a wise man, and he will be still wiser. Teach a righteous man, and he will increase in learning. ^9

The fear of Yahweh is the beginning of wisdom.  The knowledge of the [[people/YHVH|Holy One]] is understanding. ^10

For by me your days will be multiplied.  The years of your life will be increased. ^11

If you are wise, you are wise for yourself.  If you mock, you alone will bear it. ^12

The foolish woman is loud, Undisciplined, and knows nothing. ^13

She sits at the door of her house, on a seat in the high places of the city, ^14

To call to those who pass by, who go straight on their ways, ^15

"Whoever is simple, let him turn in here."  as for him who is void of understanding, she says to him, ^16

"Stolen water is sweet.  Food eaten in secret is pleasant." ^17

But he doesn't know that the dead are there, that her guests are in the depths of Sheol. ^18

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