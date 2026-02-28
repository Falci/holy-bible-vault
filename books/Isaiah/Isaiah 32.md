---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 32
verses: 20
---
# Isaiah 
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
## Chapter 32
Behold, a king shall reign in righteousness, and princes shall rule in justice. ^1

A man shall be as a hiding place from the wind, and a covert from the storm, as streams of water in a dry place, as the shade of a large rock in a weary land. ^2

The eyes of those who see will not be dim, and the ears of those who hear will listen. ^3

The heart of the rash will understand knowledge, and the tongue of the stammerers will be ready to speak plainly. ^4

The fool will no longer be called noble, nor the scoundrel be highly respected. ^5

For the fool will speak folly, and his heart will work iniquity, to practice profanity, and to utter error against Yahweh, To make empty the soul of the hungry, and to cause the drink of the thirsty to fail. ^6

The ways of the scoundrel are evil.  He devises wicked devices to destroy the humble with lying words, even when the needy speaks right. ^7

But the noble devises noble things; and he will continue in noble things. ^8

Rise up, you women who are at ease!  Hear my voice! You careless daughters, give ear to my speech! ^9

For days beyond a year you will be troubled, you careless women; for the vintage shall fail.  The harvest won't come. ^10

Tremble, you women who are at ease!  Be troubled, you careless ones! Strip yourselves, make yourselves naked, and put sackcloth on your waist. ^11

Beat your breasts for the pleasant fields, for the fruitful vine. ^12

Thorns and briars will come up on my people's land; yes, on all the houses of joy in the joyous city. ^13

For the palace will be forsaken.  The populous city will be deserted. The hill and the watchtower will be for dens forever, a delight for wild donkeys, a pasture of flocks; ^14

Until the Spirit is poured on us from on high, and the wilderness becomes a fruitful field, and the fruitful field is considered a forest. ^15

Then justice will dwell in the wilderness; and righteousness will remain in the fruitful field. ^16

The work of righteousness will be peace; and the effect of righteousness, quietness and confidence forever. ^17

My people will abide in a peaceful habitation, in safe dwellings, and in quiet resting places. ^18

Though hail flattens the forest, and the city is leveled completely. ^19

Blessed are you who sow beside all waters, who send out the feet of the ox and the donkey. ^20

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