---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 22
verses: 33
---
# Leviticus 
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
## Chapter 22
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Tell [[people/Aaron|Aaron]] and his sons to separate themselves from the holy things of the children of Israel, which they make holy to me, and that they not profane my holy name.  I am Yahweh. ^2

"Tell them, 'If anyone of all your seed throughout your generations approaches the holy things, which the children of Israel make holy to Yahweh, having his uncleanness on him, that soul shall be cut off from before me. I am Yahweh. ^3

"'Whoever of the seed of [[people/Aaron|Aaron]] is a leper or has an issue; he shall not eat of the holy things, until he is clean. Whoever touches anything that is unclean by the dead, or a man whose seed goes from him; ^4

or whoever touches any creeping thing, whereby he may be made unclean, or a man of whom he may take uncleanness, whatever uncleanness he has; ^5

the person that touches any such shall be unclean until the evening, and shall not eat of the holy things, unless he bathe his body in water. ^6

When the sun is down, he shall be clean; and afterward he shall eat of the holy things, because it is his bread. ^7

That which dies of itself, or is torn by animals, he shall not eat, defiling himself by it.  I am Yahweh. ^8

"'They shall therefore keep my charge, lest they bear sin for it, and die therein, if they profane it. I am Yahweh who sanctifies them. ^9

"'No stranger shall eat of the holy thing:  a foreigner living with the priests, or a hired servant, shall not eat of the holy thing. ^10

But if a priest buys a slave, purchased by his money, he shall eat of it; and such as are born in his house, they shall eat of his bread. ^11

If a priest's daughter is married to an outsider, she shall not eat of the heave offering of the holy things. ^12

But if a priest's daughter is a widow, or divorced, and has no child, and has returned to her father's house, as in her youth, she may eat of her father's bread: but no stranger shall eat any of it. ^13

"'If a man eats something holy unwittingly, then he shall add the fifth part of its value to it, and shall give the holy thing to the priest. ^14

The priests shall not profane the holy things of the children of Israel, which they offer to Yahweh, ^15

and so cause them to bear the iniquity that brings guilt, when they eat their holy things:  for I am Yahweh who sanctifies them.'" ^16

Yahweh spoke to [[people/Moses|Moses]], saying, ^17

"Speak to [[people/Aaron|Aaron]], and to his sons, and to all the children of [[people/Jacob|Israel]], and say to them, 'Whoever is of the house of Israel, or of the foreigners in Israel, who offers his offering, whether it be any of their vows, or any of their freewill offerings, which they offer to Yahweh for a burnt offering; ^18

that you may be accepted, you shall offer a male without blemish, of the bulls, of the sheep, or of the goats. ^19

But whatever has a blemish, that you shall not offer: for it shall not be acceptable for you. ^20

Whoever offers a sacrifice of peace offerings to Yahweh to accomplish a vow, or for a freewill offering, of the herd or of the flock, it shall be perfect to be accepted; there shall be no blemish therein. ^21

Blind, injured, maimed, having a wart, festering, or having a running sore, you shall not offer these to Yahweh, nor make an offering by fire of them on the altar to Yahweh. ^22

Either a bull or a lamb that has any deformity or lacking in his parts, that you may offer for a freewill offering; but for a vow it shall not be accepted. ^23

That which has its testicles bruised, crushed, broken, or cut, you shall not offer to Yahweh; neither shall you do thus in your land. ^24

Neither from the hand of a foreigner shall you offer the bread of your [[people/YHVH|God]] of any of these; because their corruption is in them. There is a blemish in them.  They shall not be accepted for you.'" ^25

Yahweh spoke to [[people/Moses|Moses]], saying, ^26

"When a bull, or a sheep, or a goat, is born, then it shall remain seven days with its mother; and from the eighth day and thenceforth it shall be accepted for the offering of an offering made by fire to Yahweh. ^27

Whether it is a cow or ewe, you shall not kill it and its young both in one day. ^28

"When you sacrifice a sacrifice of thanksgiving to Yahweh, you shall sacrifice it so that you may be accepted. ^29

It shall be eaten on the same day; you shall leave none of it until the morning.  I am Yahweh. ^30

"Therefore you shall keep my commandments, and do them. I am Yahweh. ^31

You shall not profane my holy name, but I will be made holy among the children of [[people/Jacob|Israel]].  I am Yahweh who makes you holy, ^32

who brought you out of the land of Egypt, to be your [[people/YHVH|God]]. I am Yahweh." ^33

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