---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 22
verses: 25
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
## Chapter 22
The burden of the valley of vision.  What ails you now, that you have all gone up to the housetops? ^1

You that are full of shouting, a tumultuous city, a joyous town; your slain are not slain with the sword, neither are they dead in battle. ^2

All your rulers fled away together.  They were bound by the archers.  All who were found by you were bound together. They fled far away. ^3

Therefore I said, "Look away from me.  I will weep bitterly. Don't labor to comfort me for the destruction of the daughter of my people. ^4

For it is a day of confusion, and of treading down, and of perplexity, from the Lord, Yahweh of Armies, in the valley of vision; a breaking down of the walls, and a crying to the mountains." ^5

Elam carried his quiver, with chariots of men and horsemen; and Kir uncovered the shield. ^6

It happened that your choicest valleys were full of chariots, and the horsemen set themselves in array at the gate. ^7

He took away the covering of Judah; and you looked in that day to the armor in the house of the forest. ^8

You saw the breaches of the city of [[people/David|David]], that they were many; and you gathered together the waters of the lower pool. ^9

You numbered the houses of Jerusalem, and you broke down the houses to fortify the wall. ^10

You also made a reservoir between the two walls for the water of the old pool.  But you didn't look to him who had done this, neither did you have respect for him who purposed it long ago. ^11

In that day, the Lord, Yahweh of Armies, called to weeping, and to mourning, and to baldness, and to dressing in sackcloth: ^12

and behold, joy and gladness, killing oxen and killing sheep, eating flesh and drinking wine:  "Let us eat and drink, for tomorrow we will die." ^13

Yahweh of Armies revealed himself in my ears, "Surely this iniquity will not be forgiven you until you die," says the Lord, Yahweh of Armies. ^14

Thus says the Lord, Yahweh of Armies, "Go, get yourself to this treasurer, even to [[people/Shebnah|Shebna]], who is over the house, and say, ^15

'What are you doing here?  Who has you here, that you have dug out a tomb here?'  Cutting himself out a tomb on high, chiseling a habitation for himself in the rock!" ^16

Behold, Yahweh will overcome you and hurl you away violently. Yes, he will grasp you firmly. ^17

He will surely wind you around and around, and throw you like a ball into a large country.  There you will die, and there the chariots of your glory will be, you shame of your lord's house. ^18

I will thrust you from your office.  You will be pulled down from your station. ^19

It will happen in that day that I will call my servant Eliakim the son of Hilkiah, ^20

and I will clothe him with your robe, and strengthen him with your belt.  I will commit your government into his hand; and he will be a father to the inhabitants of Jerusalem, and to the house of Judah. ^21

I will lay the key of the house of [[people/David|David]] on his shoulder. He will open, and no one will shut.  He will shut, and no one will open. ^22

I will fasten him like a nail in a sure place. He will be for a throne of glory to his father's house. ^23

They will hang on him all the glory of his father's house, the offspring and the issue, every small vessel, from the cups even to all the pitchers. ^24

"In that day," says Yahweh of Armies, "the nail that was fastened in a sure place will give way.  It will be cut down, and fall. The burden that was on it will be cut off, for Yahweh has spoken it." ^25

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