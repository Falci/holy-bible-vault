---
type: chapter
book: Nahum 
book_id: 34 
chapter: 3
verses: 19
---
# Nahum 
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
Woe to the bloody city!  It is all full of lies and robbery. The prey doesn't depart. ^1

The noise of the whip, the noise of the rattling of wheels, prancing horses, and bounding chariots, ^2

the horseman mounting, and the flashing sword, the glittering spear, and a multitude of slain, and a great heap of corpses, and there is no end of the bodies.  They stumble on their bodies, ^3

because of the multitude of the prostitution of the alluring prostitute, the mistress of witchcraft, who sells nations through her prostitution, and families through her witchcraft. ^4

"Behold, I am against you," says Yahweh of Armies, "and I will lift your skirts over your face.  I will show the nations your nakedness, and the kingdoms your shame. ^5

I will throw abominable filth on you, and make you vile, and will set you a spectacle. ^6

It will happen that all those who look at you will flee from you, and say, 'Nineveh is laid waste!  Who will mourn for her?' Where will I seek comforters for you?" ^7

Are you better than No-Amon,{or, Thebes} who was situated among the rivers, who had the waters around her; whose rampart was the sea, and her wall was of the sea? ^8

Cush and Egypt were her boundless strength.  Put and Libya were her helpers. ^9

Yet was she carried away.  She went into captivity. Her young children also were dashed in pieces at the head of all the streets, and they cast lots for her honorable men, and all her great men were bound in chains. ^10

You also will be drunken.  You will be hidden.  You also will seek a stronghold because of the enemy. ^11

All your fortresses will be like fig trees with the first-ripe figs: if they are shaken, they fall into the mouth of the eater. ^12

Behold, your troops in your midst are women. The gates of your land are set wide open to your enemies. The fire has devoured your bars. ^13

Draw water for the siege.  Strengthen your fortresses. Go into the clay, and tread the mortar.  Make the brick kiln strong. ^14

There the fire will devour you.  The sword will cut you off.  It will devour you like the grasshopper.  Multiply like grasshoppers. Multiply like the locust. ^15

You have increased your merchants more than the stars of the skies. The grasshopper strips, and flees away. ^16

Your guards are like the locusts, and your officials like the swarms of locusts, which settle on the walls on a cold day, but when the sun appears, they flee away, and their place is not known where they are. ^17

Your shepherds slumber, king of Assyria.  Your nobles lie down. Your people are scattered on the mountains, and there is no one to gather them. ^18

There is no healing your wound, for your injury is fatal. All who hear the report of you clap their hands over you; for who hasn't felt your endless cruelty? ^19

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