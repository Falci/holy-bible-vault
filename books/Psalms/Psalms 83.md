---
type: chapter
book: Psalms 
book_id: 19 
chapter: 83
verses: 18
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
## Chapter 83
<<A song.  A Psalm by Asaph.>> [[people/YHVH|God]], don't keep silent. Don't keep silent, and don't be still, God. ^1

For, behold, your enemies are stirred up.  Those who hate you have lifted up their heads. ^2

They conspire with cunning against your people. They plot against your cherished ones. ^3

"Come," they say, "and let's destroy them as a nation, that the name of Israel may be remembered no more." ^4

For they have conspired together with one mind. They form an alliance against you. ^5

The tents of Edom and the Ishmaelites; Moab, and the Hagrites; ^6

Gebal, Ammon, and Amalek; Philistia with the inhabitants of Tyre; ^7

Assyria also is joined with them.  They have helped the children of [[people/Lot|Lot]].  Selah. ^8

Do to them as you did to Midian, as to [[people/Sisera|Sisera]], as to [[people/Jabin|Jabin]], at the river Kishon; ^9

who perished at Endor, who became as dung for the earth. ^10

Make their nobles like [[people/Oreb|Oreb]] and [[people/Zeeb|Zeeb]]; yes, all their princes like [[people/Zebah|Zebah]] and [[people/Zalmunna|Zalmunna]]; ^11

who said, "Let us take possession of [[people/YHVH|God]]'s pasturelands." ^12

My [[people/YHVH|God]], make them like tumbleweed; like chaff before the wind. ^13

As the fire that burns the forest, as the flame that sets the mountains on fire, ^14

so pursue them with your tempest, and terrify them with your storm. ^15

Fill their faces with confusion, that they may seek your name, Yahweh. ^16

Let them be disappointed and dismayed forever.  Yes, let them be confounded and perish; ^17

that they may know that you alone, whose name is Yahweh, are [[people/YHVH|the Most High]] over all the earth. ^18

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