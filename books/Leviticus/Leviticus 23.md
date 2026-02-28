---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 23
verses: 44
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
## Chapter 23
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Speak to the children of [[people/Jacob|Israel]], and tell them, 'The set feasts of Yahweh, which you shall proclaim to be holy convocations, even these are my set feasts. ^2

"'Six days shall work be done:  but on the seventh day is a Sabbath of solemn rest, a holy convocation; you shall do no manner of work. It is a Sabbath to Yahweh in all your dwellings. ^3

"'These are the set feasts of Yahweh, even holy convocations, which you shall proclaim in their appointed season. ^4

In the first month, on the fourteenth day of the month in the evening, is Yahweh's Passover. ^5

On the fifteenth day of the same month is the feast of unleavened bread to Yahweh.  Seven days you shall eat unleavened bread. ^6

In the first day you shall have a holy convocation. You shall do no regular work. ^7

But you shall offer an offering made by fire to Yahweh seven days.  In the seventh day is a holy convocation: you shall do no regular work.'" ^8

Yahweh spoke to [[people/Moses|Moses]], saying, ^9

"Speak to the children of [[people/Jacob|Israel]], and tell them, 'When you have come into the land which I give to you, and shall reap its the harvest, then you shall bring the sheaf of the first fruits of your harvest to the priest: ^10

and he shall wave the sheaf before Yahweh, to be accepted for you. On the next day after the Sabbath the priest shall wave it. ^11

On the day when you wave the sheaf, you shall offer a male lamb without blemish a year old for a burnt offering to Yahweh. ^12

The meal offering with it shall be two tenth parts of an ephah of fine flour mingled with oil, an offering made by fire to Yahweh for a sweet savor; and the drink offering with it shall be of wine, the fourth part of a hin. ^13

You shall eat neither bread, nor roasted grain, nor fresh grain, until this same day, until you have brought the offering of your [[people/YHVH|God]].  This is a statute forever throughout your generations in all your dwellings. ^14

"'You shall count from the next day after the Sabbath, from the day that you brought the sheaf of the wave offering; seven Sabbaths shall be completed: ^15

even to the next day after the seventh Sabbath you shall number fifty days; and you shall offer a new meal offering to Yahweh. ^16

You shall bring out of your habitations two loaves of bread for a wave offering made of two tenth parts of an ephah of fine flour. They shall be baked with yeast, for first fruits to Yahweh. ^17

You shall present with the bread seven lambs without blemish a year old, one young bull, and two rams.  They shall be a burnt offering to Yahweh, with their meal offering, and their drink offerings, even an offering made by fire, of a sweet aroma to Yahweh. ^18

You shall offer one male goat for a sin offering, and two male lambs a year old for a sacrifice of peace offerings. ^19

The priest shall wave them with the bread of the first fruits for a wave offering before Yahweh, with the two lambs. They shall be holy to Yahweh for the priest. ^20

You shall make proclamation on the same day:  there shall be a holy convocation to you; you shall do no regular work. This is a statute forever in all your dwellings throughout your generations. ^21

"'When you reap the harvest of your land, you shall not wholly reap into the corners of your field, neither shall you gather the gleanings of your harvest: you shall leave them for the poor, and for the foreigner. I am Yahweh your God.'" ^22

Yahweh spoke to [[people/Moses|Moses]], saying, ^23

"Speak to the children of [[people/Jacob|Israel]], saying, 'In the seventh month, on the first day of the month, shall be a solemn rest to you, a memorial of blowing of trumpets, a holy convocation. ^24

You shall do no regular work; and you shall offer an offering made by fire to Yahweh.'" ^25

Yahweh spoke to [[people/Moses|Moses]], saying, ^26

"However on the tenth day of this seventh month is the day of atonement:  it shall be a holy convocation to you, and you shall afflict yourselves; and you shall offer an offering made by fire to Yahweh. ^27

You shall do no manner of work in that same day; for it is a day of atonement, to make atonement for you before Yahweh your God. ^28

For whoever it is who shall not deny himself in that same day; shall be cut off from his people. ^29

Whoever it is who does any manner of work in that same day, that person I will destroy from among his people. ^30

You shall do no manner of work:  it is a statute forever throughout your generations in all your dwellings. ^31

It shall be a Sabbath of solemn rest for you, and you shall deny yourselves.  In the ninth day of the month at evening, from evening to evening, you shall keep your Sabbath." ^32

Yahweh spoke to [[people/Moses|Moses]], saying, ^33

"Speak to the children of [[people/Jacob|Israel]], and say, 'On the fifteenth day of this seventh month is the feast of tents for seven days to Yahweh. ^34

On the first day shall be a holy convocation:  you shall do no regular work. ^35

Seven days you shall offer an offering made by fire to Yahweh. On the eighth day shall be a holy convocation to you; and you shall offer an offering made by fire to Yahweh. It is a solemn assembly; you shall do no regular work. ^36

"'These are the appointed feasts of Yahweh, which you shall proclaim to be holy convocations, to offer an offering made by fire to Yahweh, a burnt offering, and a meal offering, a sacrifice, and drink offerings, each on its own day; ^37

besides the Sabbaths of Yahweh, and besides your gifts, and besides all your vows, and besides all your freewill offerings, which you give to Yahweh. ^38

"'So on the fifteenth day of the seventh month, when you have gathered in the fruits of the land, you shall keep the feast of Yahweh seven days:  on the first day shall be a solemn rest, and on the eighth day shall be a solemn rest. ^39

You shall take on the first day the fruit of goodly trees, branches of palm trees, and boughs of thick trees, and willows of the brook; and you shall rejoice before Yahweh your God seven days. ^40

You shall keep it a feast to Yahweh seven days in the year: it is a statute forever throughout your generations; you shall keep it in the seventh month. ^41

You shall dwell in booths seven days.  All who are native-born in Israel shall dwell in booths, ^42

that your generations may know that I made the children of [[people/Jacob|Israel]] to dwell in booths, when I brought them out of the land of Egypt. I am Yahweh your God.'" ^43

[[people/Moses|Moses]] declared to the children of [[people/Jacob|Israel]] the appointed feasts of Yahweh. ^44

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