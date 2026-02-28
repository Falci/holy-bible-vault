---
type: chapter
book: Exodus 
book_id: 2 
chapter: 30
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
## Chapter 30
"You shall make an altar to burn incense on.  You shall make it of acacia wood. ^1

Its length shall be a cubit, and its breadth a cubit. It shall be square, and its height shall be two cubits. Its horns shall be of one piece with it. ^2

You shall overlay it with pure gold, the top of it, the sides of it around it, and its horns; and you shall make a gold molding around it. ^3

You shall make two golden rings for it under its molding; on its two ribs, on its two sides you shall make them; and they shall be for places for poles with which to bear it. ^4

You shall make the poles of acacia wood, and overlay them with gold. ^5

You shall put it before the veil that is by the ark of the testimony, before the mercy seat that is over the testimony, where I will meet with you. ^6

[[people/Aaron|Aaron]] shall burn incense of sweet spices on it every morning. When he tends the lamps, he shall burn it. ^7

When [[people/Aaron|Aaron]] lights the lamps at evening, he shall burn it, a perpetual incense before Yahweh throughout your generations. ^8

You shall offer no strange incense on it, nor burnt offering, nor meal offering; and you shall pour no drink offering on it. ^9

[[people/Aaron|Aaron]] shall make atonement on its horns once in the year; with the blood of the sin offering of atonement once in the year he shall make atonement for it throughout your generations. It is most holy to Yahweh." ^10

Yahweh spoke to [[people/Moses|Moses]], saying, ^11

"When you take a census of the children of [[people/Jacob|Israel]], according to those who are numbered among them, then each man shall give a ransom for his soul to Yahweh, when you number them; that there be no plague among them when you number them. ^12

They shall give this, everyone who passes over to those who are numbered, half a shekel after the shekel of the sanctuary; (the shekel is twenty gerahs;) half a shekel for an offering to Yahweh. ^13

Everyone who passes over to those who are numbered, from twenty years old and upward, shall give the offering to Yahweh. ^14

The rich shall not give more, and the poor shall not give less, than the half shekel, when they give the offering of Yahweh, to make atonement for your souls. ^15

You shall take the atonement money from the children of [[people/Jacob|Israel]], and shall appoint it for the service of the tent of meeting; that it may be a memorial for the children of Israel before Yahweh, to make atonement for your souls." ^16

Yahweh spoke to [[people/Moses|Moses]], saying, ^17

"You shall also make a basin of brass, and the base of it of brass, in which to wash.  You shall put it between the tent of meeting and the altar, and you shall put water in it. ^18

[[people/Aaron|Aaron]] and his sons shall wash their hands and their feet in it. ^19

When they go into the tent of meeting, they shall wash with water, that they not die; or when they come near to the altar to minister, to burn an offering made by fire to Yahweh. ^20

So they shall wash their hands and their feet, that they not die: and it shall be a statute forever to them, even to him and to his descendants throughout their generations." ^21

Moreover Yahweh spoke to [[people/Moses|Moses]], saying, ^22

"Also take fine spices:  of liquid myrrh, five hundred shekels; and of fragrant cinnamon half as much, even two hundred and fifty; and of fragrant cane, two hundred and fifty; ^23

and of cassia five hundred, after the shekel of the sanctuary; and a hin of olive oil. ^24

You shall make it a holy anointing oil, a perfume compounded after the art of the perfumer:  it shall be a holy anointing oil. ^25

You shall use it to anoint the tent of meeting, the ark of the testimony, ^26

the table and all its articles, the lampstand and its accessories, the altar of incense, ^27

the altar of burnt offering with all its utensils, and the basin with its base. ^28

You shall sanctify them, that they may be most holy. Whatever touches them shall be holy. ^29

You shall anoint [[people/Aaron|Aaron]] and his sons, and sanctify them, that they may minister to me in the priest's office. ^30

You shall speak to the children of [[people/Jacob|Israel]], saying, 'This shall be a holy anointing oil to me throughout your generations. ^31

It shall not be poured on man's flesh, neither shall you make any like it, according to its composition:  it is holy. It shall be holy to you. ^32

Whoever compounds any like it, or whoever puts any of it on a stranger, he shall be cut off from his people.'" ^33

Yahweh said to [[people/Moses|Moses]], "Take to yourself sweet spices, gum resin, and onycha, and galbanum; sweet spices with pure frankincense: of each shall there be an equal weight; ^34

and you shall make incense of it, a perfume after the art of the perfumer, seasoned with salt, pure and holy: ^35

and you shall beat some of it very small, and put some of it before the testimony in the tent of meeting, where I will meet with you. It shall be to you most holy. ^36

The incense which you shall make, according to its composition you shall not make for yourselves:  it shall be to you holy for Yahweh. ^37

Whoever shall make any like that, to smell of it, he shall be cut off from his people." ^38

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