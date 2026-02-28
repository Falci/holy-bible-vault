---
type: chapter
book: Exodus 
book_id: 2 
chapter: 25
verses: 40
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
## Chapter 25
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Speak to the children of [[people/Jacob|Israel]], that they take an offering for me. From everyone whose heart makes him willing you shall take my offering. ^2

This is the offering which you shall take from them: gold, silver, brass, ^3

blue, purple, scarlet, fine linen, goats' hair, ^4

rams' skins dyed red, sea cow hides, acacia wood, ^5

oil for the light, spices for the anointing oil and for the sweet incense, ^6

onyx stones, and stones to be set for the ephod and for the breastplate. ^7

Let them make me a sanctuary, that I may dwell among them. ^8

According to all that I show you, the pattern of the tent, and the pattern of all of its furniture, even so you shall make it. ^9

"They shall make an ark of acacia wood.  Its length shall be two and a half cubits, its breadth a cubit and a half, and a cubit and a half its height. ^10

You shall overlay it with pure gold.  Inside and outside shall you overlay it, and shall make a gold molding around it. ^11

You shall cast four rings of gold for it, and put them in its four feet.  Two rings shall be on the one side of it, and two rings on the other side of it. ^12

You shall make poles of acacia wood, and overlay them with gold. ^13

You shall put the poles into the rings on the sides of the ark to carry the ark. ^14

The poles shall be in the rings of the ark.  They shall not be taken from it. ^15

You shall put the testimony which I shall give you into the ark. ^16

You shall make a mercy seat of pure gold.  Two and a half cubits shall be its length, and a cubit and a half its breadth. ^17

You shall make two cherubim of hammered gold.  You shall make them at the two ends of the mercy seat. ^18

Make one cherub at the one end, and one cherub at the other end. You shall make the cherubim on its two ends of one piece with the mercy seat. ^19

The cherubim shall spread out their wings upward, covering the mercy seat with their wings, with their faces toward one another. The faces of the cherubim shall be toward the mercy seat. ^20

You shall put the mercy seat on top of the ark, and in the ark you shall put the testimony that I will give you. ^21

There I will meet with you, and I will tell you from above the mercy seat, from between the two cherubim which are on the ark of the testimony, all that I command you for the children of [[people/Jacob|Israel]]. ^22

"You shall make a table of acacia wood.  Two cubits shall be its length, and a cubit its breadth, and one and a half cubits its height. ^23

You shall overlay it with pure gold, and make a gold molding around it. ^24

You shall make a rim of a handbreadth around it. You shall make a golden molding on its rim around it. ^25

You shall make four rings of gold for it, and put the rings in the four corners that are on its four feet. ^26

the rings shall be close to the rim, for places for the poles to carry the table. ^27

You shall make the poles of acacia wood, and overlay them with gold, that the table may be carried with them. ^28

You shall make its dishes, its spoons, its ladles, and its bowls to pour out offerings with.  Of pure gold shall you make them. ^29

You shall set bread of the presence on the table before me always. ^30

"You shall make a lampstand of pure gold.  Of hammered work shall the lampstand be made, even its base, its shaft, its cups, its buds, and its flowers, shall be of one piece with it. ^31

There shall be six branches going out of its sides: three branches of the lampstand out of its one side, and three branches of the lampstand out of its other side; ^32

three cups made like almond blossoms in one branch, a bud and a flower; and three cups made like almond blossoms in the other branch, a bud and a flower, so for the six branches going out of the lampstand; ^33

and in the lampstand four cups made like almond blossoms, its buds and its flowers; ^34

and a bud under two branches of one piece with it, and a bud under two branches of one piece with it, and a bud under two branches of one piece with it, for the six branches going out of the lampstand. ^35

Their buds and their branches shall be of one piece with it, the whole of it one beaten work of pure gold. ^36

You shall make its lamps seven, and they shall light its lamps to give light to the space in front of it. ^37

Its snuffers and its snuff dishes shall be of pure gold. ^38

It shall be made of a talent of pure gold, with all these accessories. ^39

See that you make them after their pattern, which has been shown to you on the mountain. ^40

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