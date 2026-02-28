---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 17
verses: 14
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
## Chapter 17
The burden of Damascus:  "Behold, Damascus is taken away from being a city, and it will be a ruinous heap. ^1

The cities of Aroer are forsaken.  They will be for flocks, which shall lie down, and none shall make them afraid. ^2

The fortress shall cease from Ephraim, and the kingdom from Damascus, and the remnant of Syria.  They will be as the glory of the children of [[people/Jacob|Israel]]," says Yahweh of Armies. ^3

"It will happen in that day that the glory of Jacob will be made thin, and the fatness of his flesh will become lean. ^4

It will be like when the harvester gathers the wheat, and his arm reaps the grain.  Yes, it will be like when one gleans grain in the valley of Rephaim. ^5

Yet gleanings will be left there, like the shaking of an olive tree, two or three olives in the top of the uppermost bough, four or five in the outermost branches of a fruitful tree," says Yahweh, the God of Israel. ^6

In that day, people will look to their [[people/YHVH|Maker]], and their eyes will have respect for the [[people/YHVH|Holy One of Israel]]. ^7

They will not look to the altars, the work of their hands; neither shall they respect that which their fingers have made, either the Asherim, or the incense altars. ^8

In that day, their strong cities will be like the forsaken places in the woods and on the mountain top, which were forsaken from before the children of [[people/Jacob|Israel]]; and it will be a desolation. ^9

For you have forgotten the God of your salvation, and have not remembered the rock of your strength.  Therefore you plant pleasant plants, and set out foreign seedlings. ^10

In the day of your planting, you hedge it in.  In the morning, you make your seed blossom, but the harvest flees away in the day of grief and of desperate sorrow. ^11

Ah, the uproar of many peoples, who roar like the roaring of the seas; and the rushing of nations, that rush like the rushing of mighty waters! ^12

The nations will rush like the rushing of many waters: but he will rebuke them, and they will flee far off, and will be chased like the chaff of the mountains before the wind, and like the whirling dust before the storm. ^13

At evening, behold, terror!  Before the morning, they are no more. This is the portion of those who plunder us, and the lot of those who rob us. ^14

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