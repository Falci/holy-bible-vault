---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 43
verses: 27
---
# Ezekiel 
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
## Chapter 43
Afterward he brought me to the gate, even the gate that looks toward the east. ^1

Behold, the glory of the [[people/YHVH|God of Israel]] came from the way of the east:  and his voice was like the sound of many waters; and the earth shined with his glory. ^2

It was according to the appearance of the vision which I saw, even according to the vision that I saw when I came to destroy the city; and the visions were like the vision that I saw by the river Chebar; and I fell on my face. ^3

The glory of Yahweh came into the house by the way of the gate whose prospect is toward the east. ^4

The Spirit took me up, and brought me into the inner court; and behold, the glory of Yahweh filled the house. ^5

I heard one speaking to me out of the house; and a man stood by me. ^6

He said to me, [[people/Ezekiel|Son of man]], [this is] the place of my throne, and the place of the soles of my feet, where I will dwell in the midst of the children of [[people/Jacob|Israel]] forever. The house of Israel shall no more defile my holy name, neither they, nor their kings, by their prostitution, and by the dead bodies of their kings [in] their high places; ^7

in their setting of their threshold by my threshold, and their doorpost beside my doorpost, and there was [but] the wall between me and them; and they have defiled my holy name by their abominations which they have committed: therefore I have consumed them in my anger. ^8

Now let them put away their prostitution, and the dead bodies of their kings, far from me; and I will dwell in the midst of them forever. ^9

You, son of man, show the house to the house of [[people/Jacob|Israel]], that they may be ashamed of their iniquities; and let them measure the pattern. ^10

If they be ashamed of all that they have done, make known to them the form of the house, and the fashion of it, and the exits of it, and the entrances of it, and all the forms of it, and all the ordinances of it, and all the forms of it, and all the laws of it; and write it in their sight; that they may keep the whole form of it, and all the ordinances of it, and do them. ^11

This is the law of the house:  on the top of the mountain the whole limit of it round about shall be most holy. Behold, this is the law of the house. ^12

These are the measures of the altar by cubits (the cubit is a cubit and a handbreadth):  the bottom shall be a cubit, and the breadth a cubit, and the border of it by the edge of it round about a span; and this shall be the base of the altar. ^13

From the bottom on the ground to the lower ledge shall be two cubits, and the breadth one cubit; and from the lesser ledge to the greater ledge shall be four cubits, and the breadth a cubit. ^14

The upper altar shall be four cubits; and from the altar hearth and upward there shall be four horns. ^15

The altar hearth shall be twelve [cubits] long by twelve broad, square in the four sides of it. ^16

The ledge shall be fourteen [cubits] long by fourteen broad in the four sides of it; and the border about it shall be half a cubit; and the bottom of it shall be a cubit round about; and the steps of it shall look toward the east. ^17

He said to me, [[people/Ezekiel|Son of man]], thus says the Lord Yahweh:  These are the ordinances of the altar in the day when they shall make it, to offer burnt offerings thereon, and to sprinkle blood thereon. ^18

You shall give to the priests the Levites who are of the seed of [[people/Zadok_3|Zadok]], who are near to me, to minister to me, says the Lord Yahweh, a young bull for a sin offering. ^19

You shall take of the blood of it, and put it on the four horns of it, and on the four corners of the ledge, and on the border round about: thus shall you cleanse it and make atonement for it. ^20

You shall also take the bull of the sin offering, and it shall be burnt in the appointed place of the house, outside of the sanctuary. ^21

On the second day you shall offer a male goat without blemish for a sin offering; and they shall cleanse the altar, as they did cleanse it with the bull. ^22

When you have made an end of cleansing it, you shall offer a young bull without blemish, and a ram out of the flock without blemish. ^23

You shall bring them near before Yahweh, and the priests shall cast salt on them, and they shall offer them up for a burnt offering to Yahweh. ^24

Seven days shall you prepare every day a goat for a sin offering: they shall also prepare a young bull, and a ram out of the flock, without blemish. ^25

Seven days shall they make atonement for the altar and purify it; so shall they consecrate it. ^26

When they have accomplished the days, it shall be that on the eighth day, and forward, the priests shall make your burnt offerings on the altar, and your peace offerings; and I will accept you, says the Lord Yahweh. ^27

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