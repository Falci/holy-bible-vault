---
type: chapter
book: Psalms 
book_id: 19 
chapter: 60
verses: 12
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
## Chapter 60
<<For the Chief Musician.  To the tune of "The Lily of the Covenant." A teaching poem by David, when he fought with Aram Naharaim and with Aram Zobah, and Joab returned, and killed twelve thousand of Edom in the Valley of Salt.>> [[people/YHVH|God]], you have rejected us.  You have broken us down.  You have been angry. Restore us, again. ^1

You have made the land tremble.  You have torn it. Mend its fractures, for it quakes. ^2

You have shown your people hard things.  You have made us drink the wine that makes us stagger. ^3

You have given a banner to those who fear you, that it may be displayed because of the truth.  Selah. ^4

So that your beloved may be delivered, save with your right hand, and answer us. ^5

[[people/YHVH|God]] has spoken from his sanctuary:  "I will triumph. I will divide Shechem, and measure out the valley of Succoth. ^6

Gilead is mine, and Manasseh is mine.  Ephraim also is the defense of my head.  Judah is my scepter. ^7

Moab is my wash basin.  I will throw my shoe on Edom. I shout in triumph over Philistia." ^8

Who will bring me into the strong city?  Who has led me to Edom? ^9

Haven't you, [[people/YHVH|God]], rejected us?  You don't go out with our armies, God. ^10

Give us help against the adversary, for the help of man is vain. ^11

Through [[people/YHVH|God]] we shall do valiantly, for it is he who will tread down our adversaries. ^12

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