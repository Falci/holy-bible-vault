---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 10
verses: 20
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
## Chapter 10
[[people/Nadab|Nadab]] and [[people/Abihu|Abihu]], the sons of [[people/Aaron|Aaron]], each took his censer, and put fire in it, and laid incense on it, and offered strange fire before Yahweh, which he had not commanded them. ^1

And fire came forth from before Yahweh, and devoured them, and they died before Yahweh. ^2

Then [[people/Moses|Moses]] said to [[people/Aaron|Aaron]], "This is what Yahweh spoke of, saying, 'I will show myself holy to those who come near me, and before all the people I will be glorified.'" Aaron held his peace. ^3

[[people/Moses|Moses]] called [[people/Mishael|Mishael]] and [[people/Elzaphan|Elzaphan]], the sons of [[people/Uzziel|Uzziel]] the uncle of [[people/Aaron|Aaron]], and said to them, "Draw near, carry your brothers from before the sanctuary out of the camp." ^4

So they drew near, and carried them in their coats out of the camp, as [[people/Moses|Moses]] had said. ^5

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], and to [[people/Eleazar|Eleazar]] and to [[people/Ithamar|Ithamar]], his sons, "Don't let the hair of your heads go loose, neither tear your clothes; that you don't die, and that he not be angry with all the congregation:  but let your brothers, the whole house of [[people/Jacob|Israel]], bewail the burning which Yahweh has kindled. ^6

You shall not go out from the door of the Tent of Meeting, lest you die; for the anointing oil of Yahweh is on you." They did according to the word of [[people/Moses|Moses]]. ^7

Yahweh spoke to [[people/Aaron|Aaron]], saying, ^8

"Drink no wine nor strong drink, you, nor your sons with you, when you go into the Tent of Meeting, that you don't die: it shall be a statute forever throughout your generations: ^9

and that you are to make a distinction between the holy and the common, and between the unclean and the clean; ^10

and that you are to teach the children of [[people/Jacob|Israel]] all the statutes which Yahweh has spoken to them by [[people/Moses|Moses]]." ^11

[[people/Moses|Moses]] spoke to [[people/Aaron|Aaron]], and to [[people/Eleazar|Eleazar]] and to [[people/Ithamar|Ithamar]], his sons who were left, "Take the meal offering that remains of the offerings of Yahweh made by fire, and eat it without yeast beside the altar; for it is most holy; ^12

and you shall eat it in a holy place, because it is your portion, and your sons' portion, of the offerings of Yahweh made by fire: for so I am commanded. ^13

The waved breast and the heaved thigh you shall eat in a clean place, you, and your sons, and your daughters with you: for they are given as your portion, and your sons' portion, out of the sacrifices of the peace offerings of the children of [[people/Jacob|Israel]]. ^14

The heaved thigh and the waved breast they shall bring with the offerings made by fire of the fat, to wave it for a wave offering before Yahweh:  and it shall be yours, and your sons' with you, as a portion forever; as Yahweh has commanded." ^15

[[people/Moses|Moses]] diligently inquired about the goat of the sin offering, and, behold, it was burned:  and he was angry with [[people/Eleazar|Eleazar]] and with [[people/Ithamar|Ithamar]], the sons of [[people/Aaron|Aaron]] who were left, saying, ^16

"Why haven't you eaten the sin offering in the place of the sanctuary, seeing it is most holy, and he has given it you to bear the iniquity of the congregation, to make atonement for them before Yahweh? ^17

Behold, its blood was not brought into the inner part of the sanctuary:  you certainly should have eaten it in the sanctuary, as I commanded." ^18

[[people/Aaron|Aaron]] spoke to [[people/Moses|Moses]], "Behold, this day they have offered their sin offering and their burnt offering before Yahweh; and such things as these have happened to me:  and if I had eaten the sin offering today, would it have been pleasing in the sight of Yahweh?" ^19

When [[people/Moses|Moses]] heard that, it was pleasing in his sight. ^20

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