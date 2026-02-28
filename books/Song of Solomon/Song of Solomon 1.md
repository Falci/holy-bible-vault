---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 1
verses: 17
---
# Song of Solomon 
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
## Chapter 1
The Song of songs, which is [[people/Solomon|Solomon]]'s. Beloved ^1

Let him kiss me with the kisses of his mouth; for your love is better than wine. ^2

Your oils have a pleasing fragrance.  Your name is oil poured forth, therefore the virgins love you. ^3

Take me away with you.  Let us hurry.  The king has brought me into his chambers.  Friends We will be glad and rejoice in you. We will praise your love more than wine!  Beloved They are right to love you. ^4

I am dark, but lovely, you daughters of Jerusalem, like Kedar's tents, like [[people/Solomon|Solomon]]'s curtains. ^5

Don't stare at me because I am dark, because the sun has scorched me. My mother's sons were angry with me.  They made me keeper of the vineyards.  I haven't kept my own vineyard. ^6

Tell me, you whom my soul loves, where you graze your flock, where you rest them at noon; For why should I be as one who is veiled beside the flocks of your companions?  Lover ^7

If you don't know, most beautiful among women, follow the tracks of the sheep.  Graze your young goats beside the shepherds' tents. ^8

I have compared you, my love, to a steed in [[people/Pharaoh_4|Pharaoh]]'s chariots. ^9

Your cheeks are beautiful with earrings, your neck with strings of jewels. ^10

We will make you earrings of gold, with studs of silver. Beloved ^11

While the king sat at his table, my perfume spread its fragrance. ^12

My beloved is to me a sachet of myrrh, that lies between my breasts. ^13

My beloved is to me a cluster of henna blossoms from the vineyards of En Gedi.  Lover ^14

Behold, you are beautiful, my love.  Behold, you are beautiful. Your eyes are doves.  Beloved ^15

Behold, you are beautiful, my beloved, yes, pleasant; and our couch is verdant.  Lover ^16

The beams of our house are cedars.  Our rafters are firs. Beloved ^17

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