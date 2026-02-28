---
type: chapter
book: Psalms 
book_id: 19 
chapter: 58
verses: 11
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
## Chapter 58
<<For the Chief Musician.  To the tune of "Do Not Destroy." A poem by David.>> Do you indeed speak righteousness, silent ones? Do you judge blamelessly, you sons of men? ^1

No, in your heart you plot injustice.  You measure out the violence of your hands in the earth. ^2

The wicked go astray from the womb.  They are wayward as soon as they are born, speaking lies. ^3

Their poison is like the poison of a snake; like a deaf cobra that stops its ear, ^4

which doesn't listen to the voice of charmers, no matter how skillful the charmer may be. ^5

Break their teeth, [[people/YHVH|God]], in their mouth.  Break out the great teeth of the young lions, Yahweh. ^6

Let them vanish as water that flows away.  When they draw the bow, let their arrows be made blunt. ^7

Let them be like a snail which melts and passes away, like the stillborn child, who has not seen the sun. ^8

Before your pots can feel the heat of the thorns, he will sweep away the green and the burning alike. ^9

The righteous shall rejoice when he sees the vengeance. He shall wash his feet in the blood of the wicked; ^10

so that men shall say, "Most certainly there is a reward for the righteous.  Most certainly there is a [[people/YHVH|God]] who judges the earth." ^11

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