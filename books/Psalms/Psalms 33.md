---
type: chapter
book: Psalms 
book_id: 19 
chapter: 33
verses: 22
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
## Chapter 33
Rejoice in Yahweh, you righteous!  Praise is fitting for the upright. ^1

Give thanks to Yahweh with the lyre.  Sing praises to him with the harp of ten strings. ^2

Sing to him a new song.  Play skillfully with a shout of joy! ^3

For the word of Yahweh is right.  All his work is done in faithfulness. ^4

He loves righteousness and justice.  The earth is full of the loving kindness of Yahweh. ^5

By Yahweh's word, the heavens were made; all their army by the breath of his mouth. ^6

He gathers the waters of the sea together as a heap. He lays up the deeps in storehouses. ^7

Let all the earth fear Yahweh.  Let all the inhabitants of the world stand in awe of him. ^8

For he spoke, and it was done.  He commanded, and it stood firm. ^9

Yahweh brings the counsel of the nations to nothing. He makes the thoughts of the peoples to be of no effect. ^10

The counsel of Yahweh stands fast forever, the thoughts of his heart to all generations. ^11

Blessed is the nation whose [[people/YHVH|God]] is Yahweh, the people whom he has chosen for his own inheritance. ^12

Yahweh looks from heaven.  He sees all the sons of men. ^13

From the place of his habitation he looks out on all the inhabitants of the earth, ^14

he who fashions all of their hearts; and he considers all of their works. ^15

There is no king saved by the multitude of an army. A mighty man is not delivered by great strength. ^16

A horse is a vain thing for safety, neither does he deliver any by his great power. ^17

Behold, Yahweh's eye is on those who fear him, on those who hope in his loving kindness; ^18

to deliver their soul from death, to keep them alive in famine. ^19

Our soul has waited for Yahweh.  He is our help and our shield. ^20

For our heart rejoices in him, because we have trusted in his holy name. ^21

Let your loving kindness be on us, Yahweh, since we have hoped in you.  {} ^22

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