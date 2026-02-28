---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 4
verses: 16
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
## Chapter 4
Behold, you are beautiful, my love.  Behold, you are beautiful. Your eyes are doves behind your veil.  Your hair is as a flock of goats, that descend from Mount Gilead. ^1

Your teeth are like a newly shorn flock, which have come up from the washing, where every one of them has twins. None is bereaved among them. ^2

Your lips are like scarlet thread.  Your mouth is lovely. Your temples are like a piece of a pomegranate behind your veil. ^3

Your neck is like [[people/David|David]]'s tower built for an armory, whereon a thousand shields hang, all the shields of the mighty men. ^4

Your two breasts are like two fawns that are twins of a roe, which feed among the lilies. ^5

Until the day is cool, and the shadows flee away, I will go to the mountain of myrrh, to the hill of frankincense. ^6

You are all beautiful, my love.  There is no spot in you. ^7

Come with me from Lebanon, my bride, with me from Lebanon. Look from the top of Amana, from the top of Senir and Hermon, from the lions' dens, from the mountains of the leopards. ^8

You have ravished my heart, my sister, my bride. You have ravished my heart with one of your eyes, with one chain of your neck. ^9

How beautiful is your love, my sister, my bride! How much better is your love than wine!  The fragrance of your perfumes than all manner of spices! ^10

Your lips, my bride, drip like the honeycomb.  Honey and milk are under your tongue.  The smell of your garments is like the smell of Lebanon. ^11

A locked up garden is my sister, my bride; a locked up spring, a sealed fountain. ^12

Your shoots are an orchard of pomegranates, with precious fruits: henna with spikenard plants, ^13

spikenard and saffron, calamus and cinnamon, with every kind of incense tree; myrrh and aloes, with all the best spices, ^14

a fountain of gardens, a well of living waters, flowing streams from Lebanon.  Beloved ^15

Awake, north wind; and come, you south!  Blow on my garden, that its spices may flow out.  Let my beloved come into his garden, and taste his precious fruits.  Lover ^16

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