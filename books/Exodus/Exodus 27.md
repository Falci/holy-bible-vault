---
type: chapter
book: Exodus 
book_id: 2 
chapter: 27
verses: 21
---
# Exodus 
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
## Chapter 27
"You shall make the altar of acacia wood, five cubits long, and five cubits broad; the altar shall be foursquare: and its height shall be three cubits. ^1

You shall make its horns on its four corners; its horns shall be of one piece with it; and you shall overlay it with brass. ^2

You shall make its pots to take away its ashes, its shovels, its basins, its flesh hooks, and its fire pans: all its vessels you shall make of brass. ^3

You shall make a grating for it of network of brass: and on the net you shall make four bronze rings in its four corners. ^4

You shall put it under the ledge around the altar beneath, that the net may reach halfway up the altar. ^5

You shall make poles for the altar, poles of acacia wood, and overlay them with brass. ^6

Its poles shall be put into the rings, and the poles shall be on the two sides of the altar, when carrying it. ^7

Hollow with planks shall you make it:  as it has been shown you on the mountain, so shall they make it. ^8

"You shall make the court of the tent:  for the south side southward there shall be hangings for the court of fine twined linen one hundred cubits long for one side: ^9

and the pillars of it shall be twenty, and their sockets twenty, of brass; the hooks of the pillars and their fillets shall be of silver. ^10

Likewise for the north side in length there shall be hangings one hundred cubits long, and the pillars of it twenty, and their sockets twenty, of brass; the hooks of the pillars, and their fillets, of silver. ^11

For the breadth of the court on the west side shall be hangings of fifty cubits; their pillars ten, and their sockets ten. ^12

The breadth of the court on the east side eastward shall be fifty cubits. ^13

The hangings for the one side of the gate shall be fifteen cubits; their pillars three, and their sockets three. ^14

For the other side shall be hangings of fifteen cubits; their pillars three, and their sockets three. ^15

For the gate of the court shall be a screen of twenty cubits, of blue, and purple, and scarlet, and fine twined linen, the work of the embroiderer; their pillars four, and their sockets four. ^16

All the pillars of the court round about shall be filleted with silver; their hooks of silver, and their sockets of brass. ^17

The length of the court shall be one hundred cubits, and the breadth fifty every where, and the height five cubits, of fine twined linen, and their sockets of brass. ^18

All the instruments of the tent in all its service, and all the pins of it, and all the pins of the court, shall be of brass. ^19

"You shall command the children of [[people/Jacob|Israel]], that they bring to you pure olive oil beaten for the light, to cause a lamp to burn continually. ^20

In the tent of meeting, outside the veil which is before the testimony, [[people/Aaron|Aaron]] and his sons shall keep it in order from evening to morning before Yahweh:  it shall be a statute forever throughout their generations on the behalf of the children of [[people/Jacob|Israel]]. ^21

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