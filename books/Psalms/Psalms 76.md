---
type: chapter
book: Psalms 
book_id: 19 
chapter: 76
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
## Chapter 76
<<For the Chief Musician.  On stringed instruments. A Psalm by Asaph.  A song.>> In Judah, [[people/YHVH|God]] is known. His name is great in Israel. ^1

His tent is also in Salem; His dwelling place in Zion. ^2

There he broke the flaming arrows of the bow, the shield, and the sword, and the weapons of war.  Selah. ^3

Glorious are you, and excellent, more than mountains of game. ^4

Valiant men lie plundered, they have slept their last sleep. None of the men of war can lift their hands. ^5

At your rebuke, [[people/YHVH|God of Jacob]], both chariot and horse are cast into a deep sleep. ^6

You, even you, are to be feared.  Who can stand in your sight when you are angry? ^7

You pronounced judgment from heaven.  The earth feared, and was silent, ^8

when [[people/YHVH|God]] arose to judgment, to save all the afflicted ones of the earth.  Selah. ^9

Surely the wrath of man praises you.  The survivors of your wrath are restrained. ^10

Make vows to Yahweh your God, and fulfill them!  Let all of his neighbors bring presents to him who is to be feared. ^11

He will cut off the spirit of princes.  He is feared by the kings of the earth. ^12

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