---
type: chapter
book: Micah 
book_id: 33 
chapter: 2
verses: 13
---
# Micah 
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
Woe to those who devise iniquity and work evil on their beds! When the morning is light, they practice it, because it is in the power of their hand. ^1

They covet fields, and seize them; and houses, and take them away: and they oppress a man and his house, even a man and his heritage. ^2

Therefore thus says Yahweh:  "Behold, I am planning against these people a disaster, from which you will not remove your necks, neither will you walk haughtily; for it is an evil time. ^3

In that day they will take up a parable against you, and lament with a doleful lamentation, saying, 'We are utterly ruined! My people's possession is divided up.  Indeed he takes it from me and assigns our fields to traitors!'" ^4

Therefore you will have no one who divides the land by lot in the assembly of Yahweh. ^5

"Don't prophesy!"  They prophesy.  "Don't prophesy about these things.  Disgrace won't overtake us." ^6

Shall it be said, O house of [[people/Jacob|Jacob]]:  "Is the Spirit of Yahweh angry? Are these his doings?  Don't my words do good to him who walks blamelessly?" ^7

But lately my people have risen up as an enemy.  You strip the robe and clothing from those who pass by without a care, returning from battle. ^8

You drive the women of my people out from their pleasant houses; from their young children you take away my blessing forever. ^9

Arise, and depart!  For this is not your resting place, because of uncleanness that destroys, even with a grievous destruction. ^10

If a man walking in a spirit of falsehood lies: "I will prophesy to you of wine and of strong drink;" he would be the prophet of this people. ^11

I will surely assemble, Jacob, all of you; I will surely gather the remnant of Israel; I will put them together as the sheep of Bozrah, as a flock in the midst of their pasture; they will swarm with people. ^12

He who breaks open the way goes up before them. They break through the gate, and go out.  And their king passes on before them, with Yahweh at their head. ^13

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