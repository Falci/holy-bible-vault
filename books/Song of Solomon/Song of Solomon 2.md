---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 2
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
## Chapter 2
I am a rose of Sharon, a lily of the valleys.  Lover ^1

As a lily among thorns, so is my love among the daughters. Beloved ^2

As the apple tree among the trees of the wood, so is my beloved among the sons.  I sat down under his shadow with great delight, his fruit was sweet to my taste. ^3

He brought me to the banquet hall.  His banner over me is love. ^4

Strengthen me with raisins, refresh me with apples; For I am faint with love. ^5

His left hand is under my head.  His right hand embraces me. ^6

I adjure you, daughters of Jerusalem, by the roes, or by the hinds of the field, that you not stir up, nor awaken love, until it so desires. ^7

The voice of my beloved!  Behold, he comes, leaping on the mountains, skipping on the hills. ^8

My beloved is like a roe or a young hart.  Behold, he stands behind our wall!  He looks in at the windows.  He glances through the lattice. ^9

My beloved spoke, and said to me, "Rise up, my love, my beautiful one, and come away. ^10

For, behold, the winter is past.  The rain is over and gone. ^11

The flowers appear on the earth.  The time of the singing has come, and the voice of the turtledove is heard in our land. ^12

The fig tree ripens her green figs.  The vines are in blossom. They give forth their fragrance.  Arise, my love, my beautiful one, and come away."  Lover ^13

My dove in the clefts of the rock, In the hiding places of the mountainside, Let me see your face.  Let me hear your voice; for your voice is sweet, and your face is lovely. ^14

Catch for us the foxes, the little foxes that spoil the vineyards; for our vineyards are in blossom.  Beloved ^15

My beloved is mine, and I am his.  He browses among the lilies. ^16

Until the day is cool, and the shadows flee away, turn, my beloved, and be like a roe or a young hart on the mountains of Bether. ^17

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