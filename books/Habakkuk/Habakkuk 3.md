---
type: chapter
book: Habakkuk 
book_id: 35 
chapter: 3
verses: 19
---
# Habakkuk 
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
## Chapter 3
A prayer of [[people/Habakkuk|Habakkuk]], the prophet, set to victorious music. ^1

Yahweh, I have heard of your fame.  I stand in awe of your deeds, Yahweh.  Renew your work in the midst of the years. In the midst of the years make it known.  In wrath, you remember mercy. ^2

[[people/YHVH|God]] came from Teman, the [[people/YHVH|Holy One]] from Mount Paran.  Selah.  His glory covered the heavens, and his praise filled the earth. ^3

His splendor is like the sunrise.  Rays shine from his hand, where his power is hidden. ^4

Plague went before him, and pestilence followed his feet. ^5

He stood, and shook the earth.  He looked, and made the nations tremble.  The ancient mountains were crumbled. The age-old hills collapsed.  His ways are eternal. ^6

I saw the tents of Cushan in affliction.  The dwellings of the land of Midian trembled. ^7

Was Yahweh displeased with the rivers?  Was your anger against the rivers, or your wrath against the sea, that you rode on your horses, on your chariots of salvation? ^8

You uncovered your bow.  You called for your sworn arrows. Selah.  You split the earth with rivers. ^9

The mountains saw you, and were afraid.  The storm of waters passed by.  The deep roared and lifted up its hands on high. ^10

The sun and moon stood still in the sky, at the light of your arrows as they went, at the shining of your glittering spear. ^11

You marched through the land in wrath.  You threshed the nations in anger. ^12

You went forth for the salvation of your people, for the salvation of your anointed.  You crushed the head of the land of wickedness. You stripped them head to foot.  Selah. ^13

You pierced the heads of his warriors with their own spears. They came as a whirlwind to scatter me, gloating as if to devour the wretched in secret. ^14

You trampled the sea with your horses, churning mighty waters. ^15

I heard, and my body trembled.  My lips quivered at the voice. Rottenness enters into my bones, and I tremble in my place, because I must wait quietly for the day of trouble, for the coming up of the people who invade us. ^16

For though the fig tree doesn't flourish, nor fruit be in the vines; the labor of the olive fails, the fields yield no food; the flocks are cut off from the fold, and there is no herd in the stalls: ^17

yet I will rejoice in Yahweh.  I will be joyful in the [[people/YHVH|God of my salvation]]! ^18

Yahweh, the Lord, is my strength.  He makes my feet like deer's feet, and enables me to go in high places. For the music director, on my stringed instruments. ^19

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