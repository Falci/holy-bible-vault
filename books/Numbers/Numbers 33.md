---
type: chapter
book: Numbers 
book_id: 4 
chapter: 33
verses: 56
---
# Numbers 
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
## Chapter 33
These are the journeys of the children of [[people/Jacob|Israel]], when they went forth out of the land of Egypt by their armies under the hand of [[people/Moses|Moses]] and [[people/Aaron|Aaron]]. ^1

[[people/Moses|Moses]] wrote their goings out according to their journeys by the commandment of Yahweh:  and these are their journeys according to their goings out. ^2

They traveled from Rameses in the first month, on the fifteenth day of the first month; on the next day after the Passover the children of [[people/Jacob|Israel]] went out with a high hand in the sight of all the Egyptians, ^3

while the Egyptians were burying all their firstborn, whom Yahweh had struck among them:  on their gods also Yahweh executed judgments. ^4

The children of [[people/Jacob|Israel]] traveled from Rameses, and encamped in Succoth. ^5

They traveled from Succoth, and encamped in Etham, which is in the edge of the wilderness. ^6

They traveled from Etham, and turned back to Pihahiroth, which is before Baal Zephon:  and they encamped before Migdol. ^7

They traveled from before Hahiroth, and passed through the midst of the sea into the wilderness:  and they went three days' journey in the wilderness of Etham, and encamped in Marah. ^8

They traveled from Marah, and came to Elim:  and in Elim were twelve springs of water, and seventy palm trees; and they encamped there. ^9

They traveled from Elim, and encamped by the Red Sea{or, Sea of Reeds}. ^10

They traveled from the Red Sea{or, Sea of Reeds}, and encamped in the wilderness of Sin. ^11

They traveled from the wilderness of Sin, and encamped in Dophkah. ^12

They traveled from Dophkah, and encamped in Alush. ^13

They traveled from Alush, and encamped in Rephidim, where was no water for the people to drink. ^14

They traveled from Rephidim, and encamped in the wilderness of Sinai. ^15

They traveled from the wilderness of Sinai, and encamped in Kibroth Hattaavah. ^16

They traveled from Kibroth Hattaavah, and encamped in Hazeroth. ^17

They traveled from Hazeroth, and encamped in Rithmah. ^18

They traveled from Rithmah, and encamped in Rimmon Perez. ^19

They traveled from Rimmon Perez, and encamped in Libnah. ^20

They traveled from Libnah, and encamped in Rissah. ^21

They traveled from Rissah, and encamped in Kehelathah. ^22

They traveled from Kehelathah, and encamped in Mount Shepher. ^23

They traveled from Mount Shepher, and encamped in Haradah. ^24

They traveled from Haradah, and encamped in Makheloth. ^25

They traveled from Makheloth, and encamped in Tahath. ^26

They traveled from Tahath, and encamped in Terah. ^27

They traveled from Terah, and encamped in Mithkah. ^28

They traveled from Mithkah, and encamped in Hashmonah. ^29

They traveled from Hashmonah, and encamped in Moseroth. ^30

They traveled from Moseroth, and encamped in Bene Jaakan. ^31

They traveled from Bene Jaakan, and encamped in Hor Haggidgad. ^32

They traveled from Hor Haggidgad, and encamped in Jotbathah. ^33

They traveled from Jotbathah, and encamped in Abronah. ^34

They traveled from Abronah, and encamped in Ezion Geber. ^35

They traveled from Ezion Geber, and encamped in the wilderness of Zin (the same is Kadesh). ^36

They traveled from Kadesh, and encamped in Mount Hor, in the edge of the land of Edom. ^37

[[people/Aaron|Aaron]] the priest went up into Mount Hor at the commandment of Yahweh, and died there, in the fortieth year after the children of [[people/Jacob|Israel]] were come out of the land of Egypt, in the fifth month, on the first day of the month. ^38

[[people/Aaron|Aaron]] was one hundred twenty-three years old when he died in Mount Hor. ^39

The Canaanite, the king of Arad, who lived in the South in the land of Canaan, heard of the coming of the children of [[people/Jacob|Israel]]. ^40

They traveled from Mount Hor, and encamped in Zalmonah. ^41

They traveled from Zalmonah, and encamped in Punon. ^42

They traveled from Punon, and encamped in Oboth. ^43

They traveled from Oboth, and encamped in Iye Abarim, in the border of Moab. ^44

They traveled from Iyim, and encamped in Dibon Gad. ^45

They traveled from Dibon Gad, and encamped in Almon Diblathaim. ^46

They traveled from Almon Diblathaim, and encamped in the mountains of Abarim, before Nebo. ^47

They traveled from the mountains of Abarim, and encamped in the plains of Moab by the Jordan at Jericho. ^48

They encamped by the Jordan, from Beth Jeshimoth even to Abel Shittim in the plains of Moab. ^49

Yahweh spoke to [[people/Moses|Moses]] in the plains of Moab by the Jordan at Jericho, saying, ^50

Speak to the children of [[people/Jacob|Israel]], and tell them, When you pass over the Jordan into the land of Canaan, ^51

then you shall drive out all the inhabitants of the land from before you, and destroy all their figured [stones], and destroy all their molten images, and demolish all their high places: ^52

and you shall take possession of the land, and dwell therein; for to you have I given the land to possess it. ^53

You shall inherit the land by lot according to your families; to the more you shall give the more inheritance, and to the fewer you shall give the less inheritance: wherever the lot falls to any man, that shall be his; according to the tribes of your fathers shall you inherit. ^54

But if you will not drive out the inhabitants of the land from before you, then shall those who you let remain of them be as pricks in your eyes, and as thorns in your sides, and they shall vex you in the land in which you dwell. ^55

It shall happen that as I thought to do to them, so will I do to you. ^56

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