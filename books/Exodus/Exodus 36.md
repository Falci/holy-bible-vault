---
type: chapter
book: Exodus 
book_id: 2 
chapter: 36
verses: 38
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
## Chapter 36
"[[people/Bezalel|Bezalel]] and [[people/Oholiab|Oholiab]] shall work with every wise-hearted man, in whom Yahweh has put wisdom and understanding to know how to work all the work for the service of the sanctuary, according to all that Yahweh has commanded." ^1

[[people/Moses|Moses]] called [[people/Bezalel|Bezalel]] and [[people/Oholiab|Oholiab]], and every wise-hearted man, in whose heart Yahweh had put wisdom, even everyone whose heart stirred him up to come to the work to do it: ^2

and they received from [[people/Moses|Moses]] all the offering which the children of Israel had brought for the work of the service of the sanctuary, with which to make it.  They brought yet to him freewill offerings every morning. ^3

All the wise men, who performed all the work of the sanctuary, each came from his work which they did. ^4

They spoke to [[people/Moses|Moses]], saying, "The people bring much more than enough for the service of the work which Yahweh commanded to make." ^5

[[people/Moses|Moses]] gave commandment, and they caused it to be proclaimed throughout the camp, saying, "Let neither man nor woman make anything else for the offering for the sanctuary." So the people were restrained from bringing. ^6

For the stuff they had was sufficient for all the work to make it, and too much. ^7

All the wise-hearted men among those who did the work made the tent with ten curtains; of fine twined linen, blue, purple, and scarlet, with cherubim, the work of the skillful workman, they made them. ^8

The length of each curtain was twenty-eight cubits, and the breadth of each curtain four cubits.  All the curtains had one measure. ^9

He coupled five curtains to one another, and the other five curtains he coupled one to another. ^10

He made loops of blue on the edge of the one curtain from the edge in the coupling.  Likewise he made in the edge of the curtain that was outmost in the second coupling. ^11

He made fifty loops in the one curtain, and he made fifty loops in the edge of the curtain that was in the second coupling. The loops were opposite one to another. ^12

He made fifty clasps of gold, and coupled the curtains one to another with the clasps:  so the tent was a unit. ^13

He made curtains of goats' hair for a covering over the tent. He made them eleven curtains. ^14

The length of each curtain was thirty cubits, and four cubits the breadth of each curtain.  The eleven curtains had one measure. ^15

He coupled five curtains by themselves, and six curtains by themselves. ^16

He made fifty loops on the edge of the curtain that was outmost in the coupling, and he made fifty loops on the edge of the curtain which was outmost in the second coupling. ^17

He made fifty clasps of brass to couple the tent together, that it might be a unit. ^18

He made a covering for the tent of rams' skins dyed red, and a covering of sea cow hides above. ^19

He made the boards for the tent of acacia wood, standing up. ^20

Ten cubits was the length of a board, and a cubit and a half the breadth of each board. ^21

Each board had two tenons, joined one to another. He made all the boards of the tent this way. ^22

He made the boards for the tent:  twenty boards for the south side southward. ^23

He made forty sockets of silver under the twenty boards; two sockets under one board for its two tenons, and two sockets under another board for its two tenons. ^24

For the second side of the tent, on the north side, he made twenty boards, ^25

and their forty sockets of silver; two sockets under one board, and two sockets under another board. ^26

For the far part of the tent westward he made six boards. ^27

He made two boards for the corners of the tent in the far part. ^28

They were double beneath, and in like manner they were all the way to the top of it to one ring.  He did thus to both of them in the two corners. ^29

There were eight boards, and their sockets of silver, sixteen sockets; under every board two sockets. ^30

He made bars of acacia wood; five for the boards of the one side of the tent, ^31

and five bars for the boards of the other side of the tent, and five bars for the boards of the tent for the hinder part westward. ^32

He made the middle bar to pass through in the midst of the boards from the one end to the other. ^33

He overlaid the boards with gold, and made their rings of gold for places for the bars, and overlaid the bars with gold. ^34

He made the veil of blue, purple, scarlet, and fine twined linen: with cherubim.  He made it the work of a skillful workman. ^35

He made four pillars of acacia for it, and overlaid them with gold. Their hooks were of gold.  He cast four sockets of silver for them. ^36

He made a screen for the door of the tent, of blue, purple, scarlet, and fine twined linen, the work of an embroiderer; ^37

and the five pillars of it with their hooks.  He overlaid their capitals and their fillets with gold, and their five sockets were of brass. ^38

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