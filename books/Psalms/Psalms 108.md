---
type: chapter
book: Psalms 
book_id: 19 
chapter: 108
verses: 13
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
## Chapter 108
<<A Song.  A Psalm by David.>> My heart is steadfast, [[people/YHVH|God]]. I will sing and I will make music with my soul. ^1

Wake up, harp and lyre!  I will wake up the dawn. ^2

I will give thanks to you, Yahweh, among the nations. I will sing praises to you among the peoples. ^3

For your loving kindness is great above the heavens. Your faithfulness reaches to the skies. ^4

Be exalted, [[people/YHVH|God]], above the heavens!  Let your glory be over all the earth. ^5

That your beloved may be delivered, save with your right hand, and answer us. ^6

[[people/YHVH|God]] has spoken from his sanctuary:  "In triumph, I will divide Shechem, and measure out the valley of Succoth. ^7

Gilead is mine.  Manasseh is mine.  Ephraim also is my helmet. Judah is my scepter. ^8

Moab is my wash pot.  I will toss my sandal on Edom. I will shout over Philistia." ^9

Who will bring me into the fortified city?  Who has led me to Edom? ^10

Haven't you rejected us, [[people/YHVH|God]]?  You don't go forth, God, with our armies. ^11

Give us help against the enemy, for the help of man is vain. ^12

Through [[people/YHVH|God]], we will do valiantly.  For it is he who will tread down our enemies. ^13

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