---
type: chapter
book: Numbers 
book_id: 4 
chapter: 28
verses: 31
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
## Chapter 28
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Command the children of [[people/Jacob|Israel]], and tell them, My offering, my food for my offerings made by fire, of a sweet savor to me, shall you observe to offer to me in their due season. ^2

You shall tell them, This is the offering made by fire which you shall offer to Yahweh:  male lambs a year old without blemish, two day by day, for a continual burnt offering. ^3

The one lamb shall you offer in the morning, and the other lamb shall you offer at even; ^4

and the tenth part of an ephah of fine flour for a meal offering, mixed with the fourth part of a hin of beaten oil. ^5

It is a continual burnt offering, which was ordained in Mount Sinai for a sweet savor, an offering made by fire to Yahweh. ^6

The drink offering of it shall be the fourth part of a hin for the one lamb:  in the holy place shall you pour out a drink offering of strong drink to Yahweh. ^7

The other lamb shall you offer at even:  as the meal offering of the morning, and as the drink offering of it, you shall offer it, an offering made by fire, of a sweet savor to Yahweh. ^8

On the Sabbath day two male lambs a year old without blemish, and two tenth parts [of an ephah] of fine flour for a meal offering, mixed with oil, and the drink offering of it: ^9

this is the burnt offering of every Sabbath, besides the continual burnt offering, and the drink offering of it. ^10

In the beginnings of your months you shall offer a burnt offering to Yahweh:  two young bulls, and one ram, seven male lambs a year old without blemish; ^11

and three tenth parts [of an ephah] of fine flour for a meal offering, mixed with oil, for each bull; and two tenth parts of fine flour for a meal offering, mixed with oil, for the one ram; ^12

and a tenth part of fine flour mixed with oil for a meal offering to every lamb; for a burnt offering of a sweet savor, an offering made by fire to Yahweh. ^13

Their drink offerings shall be half a hin of wine for a bull, and the third part of a hin for the ram, and the fourth part of a hin for a lamb:  this is the burnt offering of every month throughout the months of the year. ^14

One male goat for a sin offering to Yahweh; it shall be offered besides the continual burnt offering, and the drink offering of it. ^15

In the first month, on the fourteenth day of the month, is Yahweh's Passover. ^16

On the fifteenth day of this month shall be a feast: seven days shall unleavened bread be eaten. ^17

In the first day shall be a holy convocation:  you shall do no servile work; ^18

but you shall offer an offering made by fire, a burnt offering to Yahweh:  two young bulls, and one ram, and seven male lambs a year old; they shall be to you without blemish; ^19

and their meal offering, fine flour mixed with oil: three tenth parts shall you offer for a bull, and two tenth parts for the ram; ^20

a tenth part shall you offer for every lamb of the seven lambs; ^21

and one male goat for a sin offering, to make atonement for you. ^22

You shall offer these besides the burnt offering of the morning, which is for a continual burnt offering. ^23

After this manner you shall offer daily, for seven days, the food of the offering made by fire, of a sweet savor to Yahweh: it shall be offered besides the continual burnt offering, and the drink offering of it. ^24

On the seventh day you shall have a holy convocation: you shall do no servile work. ^25

Also in the day of the first fruits, when you offer a new meal offering to Yahweh in your [feast of] weeks, you shall have a holy convocation; you shall do no servile work; ^26

but you shall offer a burnt offering for a sweet savor to Yahweh: two young bulls, one ram, seven male lambs a year old; ^27

and their meal offering, fine flour mixed with oil, three tenth parts for each bull, two tenth parts for the one ram, ^28

a tenth part for every lamb of the seven lambs; ^29

one male goat, to make atonement for you. ^30

Besides the continual burnt offering, and the meal offering of it, you shall offer them (they shall be to you without blemish), and their drink offerings. ^31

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