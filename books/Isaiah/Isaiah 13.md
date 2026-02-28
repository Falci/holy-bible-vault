---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 13
verses: 22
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
## Chapter 13
The burden of Babylon, which [[people/Isaiah|Isaiah]] the son of [[people/Amoz|Amoz]] saw: ^1

Set up a banner on the bare mountain!  Lift up your voice to them! Wave your hand, that they may go into the gates of the nobles. ^2

I have commanded my consecrated ones; yes, I have called my mighty men for my anger, even my proudly exulting ones. ^3

The noise of a multitude is in the mountains, as of a great people; the noise of an uproar of the kingdoms of the nations gathered together!  Yahweh of Armies is mustering the army for the battle. ^4

They come from a far country, from the uttermost part of heaven, even Yahweh, and the weapons of his indignation, to destroy the whole land. ^5

Wail; for the day of Yahweh is at hand!  It will come as destruction from the [[people/YHVH|Almighty]]. ^6

Therefore all hands will be feeble, and everyone's heart will melt. ^7

They will be dismayed.  Pangs and sorrows will seize them. They will be in pain like a woman in labor.  They will look in amazement one at another.  Their faces will be faces of flame. ^8

Behold, the day of Yahweh comes, cruel, with wrath and fierce anger; to make the land a desolation, and to destroy its sinners out of it. ^9

For the stars of the sky and its constellations will not give their light.  The sun will be darkened in its going forth, and the moon will not cause its light to shine. ^10

I will punish the world for their evil, and the wicked for their iniquity.  I will cause the arrogance of the proud to cease, and will humble the haughtiness of the terrible. ^11

I will make people more rare than fine gold, even a person than the pure gold of Ophir. ^12

Therefore I will make the heavens tremble, and the earth will be shaken out of its place in the wrath of Yahweh of Armies, and in the day of his fierce anger. ^13

It will happen that like a a hunted gazelle, and like sheep that no one gathers, they will each turn to their own people, and will each flee to their own land. ^14

Everyone who is found will be thrust through.  Everyone who is captured will fall by the sword. ^15

Their infants also will be dashed in pieces before their eyes. Their houses will be ransacked, and their wives raped. ^16

Behold, I will stir up the Medes against them, who will not value silver, and as for gold, they will not delight in it. ^17

Their bows will dash the young men in pieces; and they shall have no pity on the fruit of the womb. Their eyes will not spare children. ^18

Babylon, the glory of kingdoms, the beauty of the Chaldeans' pride, will be like when [[people/YHVH|God]] overthrew Sodom and Gomorrah. ^19

It will never be inhabited, neither will it be lived in from generation to generation.  The Arabian will not pitch a tent there, neither will shepherds make their flocks lie down there. ^20

But wild animals of the desert will lie there, and their houses will be full of jackals.  Ostriches will dwell there, and wild goats will frolic there. ^21

Wolves will cry in their castles, and jackals in the pleasant palaces.  Her time is near to come, and her days will not be prolonged. ^22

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