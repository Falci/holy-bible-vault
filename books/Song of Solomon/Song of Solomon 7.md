---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 7
verses: 13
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
## Chapter 7
How beautiful are your feet in sandals, prince's daughter! Your rounded thighs are like jewels, the work of the hands of a skillful workman. ^1

Your body is like a round goblet, no mixed wine is wanting. Your waist is like a heap of wheat, set about with lilies. ^2

Your two breasts are like two fawns, that are twins of a roe. ^3

Your neck is like an ivory tower.  Your eyes are like the pools in Heshbon by the gate of Bathrabbim.  Your nose is like the tower of Lebanon which looks toward Damascus. ^4

Your head on you is like Carmel.  The hair of your head like purple. The king is held captive in its tresses. ^5

How beautiful and how pleasant you are, love, for delights! ^6

This, your stature, is like a palm tree, your breasts like its fruit. ^7

I said, "I will climb up into the palm tree.  I will take hold of its fruit."  Let your breasts be like clusters of the vine, the smell of your breath like apples, Beloved ^8

Your mouth like the best wine, that goes down smoothly for my beloved, gliding through the lips of those who are asleep. ^9

I am my beloved's. His desire is toward me. ^10

Come, my beloved, let us go forth into the field. Let us lodge in the villages. ^11

Let's go early up to the vineyards.  Let's see whether the vine has budded, its blossom is open, and the pomegranates are in flower. There I will give you my love. ^12

The mandrakes give forth fragrance.  At our doors are all kinds of precious fruits, new and old, which I have stored up for you, my beloved. ^13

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