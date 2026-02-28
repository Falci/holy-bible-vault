---
type: chapter
book: Numbers 
book_id: 4 
chapter: 29
verses: 40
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
## Chapter 29
In the seventh month, on the first day of the month, you shall have a holy convocation; you shall do no servile work: it is a day of blowing of trumpets to you. ^1

You shall offer a burnt offering for a sweet savor to Yahweh: one young bull, one ram, seven male lambs a year old without blemish; ^2

and their meal offering, fine flour mixed with oil, three tenth parts for the bull, two tenth parts for the ram, ^3

and one tenth part for every lamb of the seven lambs; ^4

and one male goat for a sin offering, to make atonement for you; ^5

besides the burnt offering of the new moon, and the meal offering of it, and the continual burnt offering and the meal offering of it, and their drink offerings, according to their ordinance, for a sweet savor, an offering made by fire to Yahweh. ^6

On the tenth day of this seventh month you shall have a holy convocation; and you shall afflict your souls: you shall do no manner of work; ^7

but you shall offer a burnt offering to Yahweh for a sweet savor: one young bull, one ram, seven male lambs a year old; they shall be to you without blemish; ^8

and their meal offering, fine flour mixed with oil, three tenth parts for the bull, two tenth parts for the one ram, ^9

a tenth part for every lamb of the seven lambs: ^10

one male goat for a sin offering; besides the sin offering of atonement, and the continual burnt offering, and the meal offering of it, and their drink offerings. ^11

On the fifteenth day of the seventh month you shall have a holy convocation; you shall do no servile work, and you shall keep a feast to Yahweh seven days: ^12

and you shall offer a burnt offering, an offering made by fire, of a sweet savor to Yahweh; thirteen young bulls, two rams, fourteen male lambs a year old; they shall be without blemish; ^13

and their meal offering, fine flour mixed with oil, three tenth parts for every bull of the thirteen bulls, two tenth parts for each ram of the two rams, ^14

and a tenth part for every lamb of the fourteen lambs; ^15

and one male goat for a sin offering, besides the continual burnt offering, the meal offering of it, and the drink offering of it. ^16

On the second day [you shall offer] twelve young bulls, two rams, fourteen male lambs a year old without blemish; ^17

and their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^18

and one male goat for a sin offering; besides the continual burnt offering, and the meal offering of it, and their drink offerings. ^19

On the third day eleven bulls, two rams, fourteen male lambs a year old without blemish; ^20

and their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^21

and one male goat for a sin offering; besides the continual burnt offering, and the meal offering of it, and the drink offering of it. ^22

On the fourth day ten bulls, two rams, fourteen male lambs a year old without blemish; ^23

their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^24

and one male goat for a sin offering; besides the continual burnt offering, the meal offering of it, and the drink offering of it. ^25

On the fifth day nine bulls, two rams, fourteen male lambs a year old without blemish; ^26

and their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^27

and one male goat for a sin offering, besides the continual burnt offering, and the meal offering of it, and the drink offering of it. ^28

On the sixth day eight bulls, two rams, fourteen male lambs a year old without blemish; ^29

and their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^30

and one male goat for a sin offering; besides the continual burnt offering, the meal offering of it, and the drink offerings of it. ^31

On the seventh day seven bulls, two rams, fourteen male lambs a year old without blemish; ^32

and their meal offering and their drink offerings for the bulls, for the rams, and for the lambs, according to their number, after the ordinance; ^33

and one male goat for a sin offering; besides the continual burnt offering, the meal offering of it, and the drink offering of it. ^34

On the eighth day you shall have a solemn assembly: you shall do no servile work; ^35

but you shall offer a burnt offering, an offering made by fire, of a sweet savor to Yahweh:  one bull, one ram, seven male lambs a year old without blemish; ^36

their meal offering and their drink offerings for the bull, for the ram, and for the lambs, shall be according to their number, after the ordinance: ^37

and one male goat for a sin offering, besides the continual burnt offering, and the meal offering of it, and the drink offering of it. ^38

These you shall offer to Yahweh in your set feasts, besides your vows, and your freewill offerings, for your burnt offerings, and for your meal offerings, and for your drink offerings, and for your peace offerings. ^39

[[people/Moses|Moses]] told the children of [[people/Jacob|Israel]] according to all that Yahweh commanded Moses. ^40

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