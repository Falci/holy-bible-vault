---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 6
verses: 38
---
# 1 Kings 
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
## Chapter 6
It happened in the four hundred and eightieth year after the children of Israel were come out of the land of Egypt, in the fourth year of [[people/Solomon|Solomon]]'s reign over Israel, in the month Ziv, which is the second month, that he began to build the house of Yahweh. ^1

The house which king Solomon built for Yahweh, the length of it was sixty cubits, and the breadth of it twenty [cubits], and the height of it thirty cubits. ^2

The porch before the temple of the house, twenty cubits was the length of it, according to the breadth of the house; [and] ten cubits was the breadth of it before the house. ^3

For the house he made windows of fixed lattice work. ^4

Against the wall of the house he built stories round about, against the walls of the house round about, both of the temple and of the oracle; and he made side chambers round about. ^5

The nethermost story was five cubits broad, and the middle was six cubits broad, and the third was seven cubits broad; for on the outside he made offsets [in the wall] of the house round about, that [the beams] should not have hold in the walls of the house. ^6

The house, when it was in building, was built of stone made ready at the quarry; and there was neither hammer nor axe nor any tool of iron heard in the house, while it was in building. ^7

The door for the middle side chambers was in the right side of the house:  and they went up by winding stairs into the middle [story], and out of the middle into the third. ^8

So he built the house, and finished it; and he covered the house with beams and planks of cedar. ^9

He built the stories against all the house, each five cubits high: and they rested on the house with timber of cedar. ^10

The word of Yahweh came to [[people/Solomon|Solomon]], saying, ^11

Concerning this house which you are building, if you will walk in my statutes, and execute my ordinances, and keep all my commandments to walk in them; then will I establish my word with you, which I spoke to [[people/David|David]] your father. ^12

I will dwell among the children of [[people/Jacob|Israel]], and will not forsake my people Israel. ^13

So [[people/Solomon|Solomon]] built the house, and finished it. ^14

He built the walls of the house within with boards of cedar: from the floor of the house to the walls of the ceiling, he covered them on the inside with wood; and he covered the floor of the house with boards of fir. ^15

He built twenty cubits on the hinder part of the house with boards of cedar from the floor to the walls [of the ceiling]: he built [them] for it within, for an oracle, even for the most holy place. ^16

The house, that is, the temple before [the oracle], was forty cubits [long]. ^17

There was cedar on the house within, carved with buds and open flowers:  all was cedar; there was no stone seen. ^18

He prepared an oracle in the midst of the house within, to set there the ark of the covenant of Yahweh. ^19

Within the oracle was [a space of] twenty cubits in length, and twenty cubits in breadth, and twenty cubits in the height of it; and he overlaid it with pure gold: and he covered the altar with cedar. ^20

So [[people/Solomon|Solomon]] overlaid the house within with pure gold: and he drew chains of gold across before the oracle; and he overlaid it with gold. ^21

The whole house he overlaid with gold, until all the house was finished:  also the whole altar that belonged to the oracle he overlaid with gold. ^22

In the oracle he made two cherubim of olive wood, each ten cubits high. ^23

Five cubits was the one wing of the cherub, and five cubits the other wing of the cherub:  from the uttermost part of the one wing to the uttermost part of the other were ten cubits. ^24

The other cherub was ten cubits:  both the cherubim were of one measure and one form. ^25

The height of the one cherub was ten cubits, and so was it of the other cherub. ^26

He set the cherubim within the inner house; and the wings of the cherubim were stretched forth, so that the wing of the one touched the one wall, and the wing of the other cherub touched the other wall; and their wings touched one another in the midst of the house. ^27

He overlaid the cherubim with gold. ^28

He carved all the walls of the house round about with carved figures of cherubim and palm trees and open flowers, inside and outside. ^29

The floor of the house he overlaid with gold, inside and outside. ^30

For the entrance of the oracle he made doors of olive wood: the lintel [and] door posts were a fifth part [of the wall]. ^31

So [he made] two doors of olive wood; and he carved on them carvings of cherubim and palm trees and open flowers, and overlaid them with gold; and he spread the gold on the cherubim, and on the palm trees. ^32

So also made he for the entrance of the temple door posts of olive wood, out of a fourth part [of the wall]; ^33

and two doors of fir wood:  the two leaves of the one door were folding, and the two leaves of the other door were folding. ^34

He carved [thereon] cherubim and palm trees and open flowers; and he overlaid them with gold fitted on the engraved work. ^35

He built the inner court with three courses of hewn stone, and a course of cedar beams. ^36

In the fourth year was the foundation of the house of Yahweh laid, in the month Ziv. ^37

In the eleventh year, in the month Bul, which is the eighth month, was the house finished throughout all the parts of it, and according to all the fashion of it.  So was he seven years in building it. ^38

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