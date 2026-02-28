---
type: chapter
book: Exodus 
book_id: 2 
chapter: 26
verses: 37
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
## Chapter 26
"Moreover you shall make the tent with ten curtains; of fine twined linen, and blue, and purple, and scarlet, with cherubim. The work of the skillful workman you shall make them. ^1

The length of each curtain shall be twenty-eight cubits, and the breadth of each curtain four cubits:  all the curtains shall have one measure. ^2

Five curtains shall be coupled together one to another; and the other five curtains shall be coupled one to another. ^3

You shall make loops of blue on the edge of the one curtain from the edge in the coupling; and likewise shall you make in the edge of the curtain that is outmost in the second coupling. ^4

You shall make fifty loops in the one curtain, and you shall make fifty loops in the edge of the curtain that is in the second coupling.  The loops shall be opposite one to another. ^5

You shall make fifty clasps of gold, and couple the curtains one to another with the clasps:  and the tent shall be a unit. ^6

"You shall make curtains of goats' hair for a covering over the tent: eleven curtains shall you make them. ^7

The length of each curtain shall be thirty cubits, and the breadth of each curtain four cubits:  the eleven curtains shall have one measure. ^8

You shall couple five curtains by themselves, and six curtains by themselves, and shall double over the sixth curtain in the forefront of the tent. ^9

You shall make fifty loops on the edge of the one curtain that is outmost in the coupling, and fifty loops on the edge of the curtain which is outmost in the second coupling. ^10

You shall make fifty clasps of brass, and put the clasps into the loops, and couple the tent together, that it may be one. ^11

The overhanging part that remains of the curtains of the tent, the half curtain that remains, shall hang over the back of the tent. ^12

The cubit on the one side, and the cubit on the other side, of that which remains in the length of the curtains of the tent, shall hang over the sides of the tent on this side and on that side, to cover it. ^13

You shall make a covering for the tent of rams' skins dyed red, and a covering of sea cow hides above. ^14

"You shall make the boards for the tent of acacia wood, standing up. ^15

Ten cubits shall be the length of a board, and one and a half cubits the breadth of each board. ^16

There shall be two tenons in each board, joined to one another: thus shall you make for all the boards of the tent. ^17

You shall make the boards for the tent, twenty boards for the south side southward. ^18

You shall make forty sockets of silver under the twenty boards; two sockets under one board for its two tenons, and two sockets under another board for its two tenons. ^19

For the second side of the tent, on the north side, twenty boards, ^20

and their forty sockets of silver; two sockets under one board, and two sockets under another board. ^21

For the far part of the tent westward you shall make six boards. ^22

Two boards shall you make for the corners of the tent in the far part. ^23

They shall be double beneath, and in like manner they shall be entire to the top of it to one ring:  thus shall it be for them both; they shall be for the two corners. ^24

There shall be eight boards, and their sockets of silver, sixteen sockets; two sockets under one board, and two sockets under another board. ^25

"You shall make bars of acacia wood:  five for the boards of the one side of the tent, ^26

and five bars for the boards of the other side of the tent, and five bars for the boards of the side of the tent, for the far part westward. ^27

The middle bar in the midst of the boards shall pass through from end to end. ^28

You shall overlay the boards with gold, and make their rings of gold for places for the bars:  and you shall overlay the bars with gold. ^29

You shall set up the tent according to the way that it was shown to you on the mountain. ^30

"You shall make a veil of blue, and purple, and scarlet, and fine twined linen, with cherubim.  The work of the skillful workman shall it be made. ^31

You shall hang it on four pillars of acacia overlaid with gold; their hooks shall be of gold, on four sockets of silver. ^32

You shall hang up the veil under the clasps, and shall bring the ark of the testimony in there within the veil: and the veil shall separate the holy place from the most holy for you. ^33

You shall put the mercy seat on the ark of the testimony in the most holy place. ^34

You shall set the table outside the veil, and the lampstand over against the table on the side of the tent toward the south: and you shall put the table on the north side. ^35

"You shall make a screen for the door of the Tent, of blue, and purple, and scarlet, and fine twined linen, the work of the embroiderer. ^36

You shall make for the screen five pillars of acacia, and overlay them with gold:  their hooks shall be of gold: and you shall cast five sockets of brass for them. ^37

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