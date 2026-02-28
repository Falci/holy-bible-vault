---
type: chapter
book: Exodus 
book_id: 2 
chapter: 35
verses: 35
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
## Chapter 35
[[people/Moses|Moses]] assembled all the congregation of the children of [[people/Jacob|Israel]], and said to them, "These are the words which Yahweh has commanded, that you should do them. ^1

'Six days shall work be done, but on the seventh day there shall be a holy day for you, a Sabbath of solemn rest to Yahweh: whoever does any work in it shall be put to death. ^2

You shall kindle no fire throughout your habitations on the Sabbath day.'" ^3

[[people/Moses|Moses]] spoke to all the congregation of the children of [[people/Jacob|Israel]], saying, "This is the thing which Yahweh commanded, saying, ^4

'Take from among you an offering to Yahweh.  Whoever is of a willing heart, let him bring it, Yahweh's offering: gold, silver, brass, ^5

blue, purple, scarlet, fine linen, goats' hair, ^6

rams' skins dyed red, sea cow hides, acacia wood, ^7

oil for the light, spices for the anointing oil and for the sweet incense, ^8

onyx stones, and stones to be set for the ephod and for the breastplate. ^9

"'Let every wise-hearted man among you come, and make all that Yahweh has commanded: ^10

the tent, its outer covering, its roof, its clasps, its boards, its bars, its pillars, and its sockets; ^11

the ark, and its poles, the mercy seat, the veil of the screen; ^12

the table with its poles and all its vessels, and the show bread; ^13

the lampstand also for the light, with its vessels, its lamps, and the oil for the light; ^14

and the altar of incense with its poles, the anointing oil, the sweet incense, the screen for the door, at the door of the tent; ^15

the altar of burnt offering, with its grating of brass, it poles, and all its vessels, the basin and its base; ^16

the hangings of the court, its pillars, their sockets, and the screen for the gate of the court; ^17

the pins of the tent, the pins of the court, and their cords; ^18

the finely worked garments, for ministering in the holy place, the holy garments for [[people/Aaron|Aaron]] the priest, and the garments of his sons, to minister in the priest's office.'" ^19

All the congregation of the children of [[people/Jacob|Israel]] departed from the presence of [[people/Moses|Moses]]. ^20

They came, everyone whose heart stirred him up, and everyone whom his spirit made willing, and brought Yahweh's offering, for the work of the tent of meeting, and for all of its service, and for the holy garments. ^21

They came, both men and women, as many as were willing-hearted, and brought brooches, earrings, signet rings, and armlets, all jewels of gold; even every man who offered an offering of gold to Yahweh. ^22

Everyone, with whom was found blue, purple, scarlet, fine linen, goats' hair, rams' skins dyed red, and sea cow hides, brought them. ^23

Everyone who did offer an offering of silver and brass brought Yahweh's offering; and everyone, with whom was found acacia wood for any work of the service, brought it. ^24

All the women who were wise-hearted spun with their hands, and brought that which they had spun, the blue, the purple, the scarlet, and the fine linen. ^25

All the women whose heart stirred them up in wisdom spun the goats' hair. ^26

The rulers brought the onyx stones, and the stones to be set, for the ephod and for the breastplate; ^27

and the spice, and the oil for the light, for the anointing oil, and for the sweet incense. ^28

The children of Israel brought a freewill offering to Yahweh; every man and woman, whose heart made them willing to bring for all the work, which Yahweh had commanded to be made by [[people/Moses|Moses]]. ^29

[[people/Moses|Moses]] said to the children of [[people/Jacob|Israel]], "Behold, Yahweh has called by name [[people/Bezalel|Bezalel]] the son of [[people/Uri|Uri]], the son of [[people/Hur|Hur]], of the tribe of [[people/Judah|Judah]]. ^30

He has filled him with the Spirit of [[people/YHVH|God]], in wisdom, in understanding, in knowledge, and in all manner of workmanship; ^31

and to make skillful works, to work in gold, in silver, in brass, ^32

in cutting of stones for setting, and in carving of wood, to work in all kinds of skillful workmanship. ^33

He has put in his heart that he may teach, both he, and [[people/Oholiab|Oholiab]], the son of [[people/Ahisamach|Ahisamach]], of the tribe of [[people/Dan|Dan]]. ^34

He has filled them with wisdom of heart, to work all manner of workmanship, of the engraver, of the skillful workman, and of the embroiderer, in blue, in purple, in scarlet, and in fine linen, and of the weaver, even of those who do any workmanship, and of those who make skillful works. ^35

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