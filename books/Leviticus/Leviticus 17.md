---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 17
verses: 16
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
## Chapter 17
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Speak to [[people/Aaron|Aaron]], and to his sons, and to all the children of [[people/Jacob|Israel]], and say to them:  'This is the thing which Yahweh has commanded, ^2

Whatever man there is of the house of [[people/Jacob|Israel]], who kills an ox, or lamb, or goat, in the camp, or who kills it outside the camp, ^3

and hasn't brought it to the door of the Tent of Meeting, to offer it as an offering to Yahweh before the tabernacle of Yahweh: blood shall be imputed to that man.  He has shed blood; and that man shall be cut off from among his people. ^4

This is to the end that the children of [[people/Jacob|Israel]] may bring their sacrifices, which they sacrifice in the open field, that they may bring them to Yahweh, to the door of the Tent of Meeting, to the priest, and sacrifice them for sacrifices of peace offerings to Yahweh. ^5

The priest shall sprinkle the blood on the altar of Yahweh at the door of the Tent of Meeting, and burn the fat for a sweet savor to Yahweh. ^6

They shall no more sacrifice their sacrifices to the goat idols, after which they play the prostitute.  This shall be a statute forever to them throughout their generations.' ^7

"You shall say to them, 'Any man there is of the house of [[people/Jacob|Israel]], or of the strangers who live as foreigners among them, who offers a burnt offering or sacrifice, ^8

and doesn't bring it to the door of the Tent of Meeting, to sacrifice it to Yahweh; that man shall be cut off from his people. ^9

"'Any man of the house of [[people/Jacob|Israel]], or of the strangers who live as foreigners among them, who eats any kind of blood, I will set my face against that soul who eats blood, and will cut him off from among his people. ^10

For the life of the flesh is in the blood; and I have given it to you on the altar to make atonement for your souls: for it is the blood that makes atonement by reason of the life. ^11

Therefore I have said to the children of [[people/Jacob|Israel]], "No person among you shall eat blood, neither shall any stranger who lives as a foreigner among you eat blood." ^12

"'Whatever man there is of the children of [[people/Jacob|Israel]], or of the strangers who live as foreigners among them, who takes in hunting any animal or bird that may be eaten; he shall pour out its blood, and cover it with dust. ^13

For as to the life of all flesh, its blood is with its life: therefore I said to the children of [[people/Jacob|Israel]], "You shall not eat the blood of any kind of flesh; for the life of all flesh is its blood.  Whoever eats it shall be cut off." ^14

"'Every person that eats what dies of itself, or that which is torn by animals, whether he is native-born or a foreigner, he shall wash his clothes, and bathe himself in water, and be unclean until the evening:  then he shall be clean. ^15

But if he doesn't wash them, or bathe his flesh, then he shall bear his iniquity.'" ^16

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