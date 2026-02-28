---
type: chapter
book: Genesis 
book_id: 1 
chapter: 2
verses: 25
---
# Genesis 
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
The heavens and the earth were finished, and all their vast array. ^1

On the seventh day [[people/YHVH|God]] finished his work which he had made; and he rested on the seventh day from all his work which he had made. ^2

[[people/YHVH|God]] blessed the seventh day, and made it holy, because he rested in it from all his work which he had created and made. ^3

This is the history of the generations of the heavens and of the earth when they were created, in the day that Yahweh [[people/YHVH|God]] made the earth and the heavens. ^4

No plant of the field was yet in the earth, and no herb of the field had yet sprung up; for Yahweh [[people/YHVH|God]] had not caused it to rain on the earth.  There was not a man to till the ground, ^5

but a mist went up from the earth, and watered the whole surface of the ground. ^6

Yahweh God formed man from the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul. ^7

Yahweh God planted a garden eastward, in Eden, and there he put the man whom he had formed. ^8

Out of the ground Yahweh God made every tree to grow that is pleasant to the sight, and good for food; the tree of life also in the middle of the garden, and the tree of the knowledge of good and evil. ^9

A river went out of Eden to water the garden; and from there it was parted, and became four heads. ^10

The name of the first is Pishon:  this is the one which flows through the whole land of Havilah, where there is gold; ^11

and the gold of that land is good.  There is aromatic resin and the onyx stone. ^12

The name of the second river is Gihon:  the same river that flows through the whole land of Cush. ^13

The name of the third river is Hiddekel:  this is the one which flows in front of Assyria.  The fourth river is the Euphrates. ^14

Yahweh God took the man, and put him into the garden of Eden to dress it and to keep it. ^15

Yahweh God commanded the man, saying, "Of every tree of the garden you may freely eat; ^16

but of the tree of the knowledge of good and evil, you shall not eat of it; for in the day that you eat of it you will surely die." ^17

Yahweh God said, "It is not good that the man should be alone; I will make him a helper suitable for him." ^18

Out of the ground Yahweh God formed every animal of the field, and every bird of the sky, and brought them to the man to see what he would call them.  Whatever the man called every living creature, that was its name. ^19

The man gave names to all livestock, and to the birds of the sky, and to every animal of the field; but for man there was not found a helper suitable for him. ^20

Yahweh God caused a deep sleep to fall on the man, and he slept; and he took one of his ribs, and closed up the flesh in its place. ^21

He made the rib, which Yahweh God had taken from the man, into a woman, and brought her to the man. ^22

The man said, "This is now bone of my bones, and flesh of my flesh. She will be called Woman, because she was taken out of Man." ^23

Therefore a man will leave his father and his mother, and will join with his wife, and they will be one flesh. ^24

They were both naked, the man and his wife, and were not ashamed. ^25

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