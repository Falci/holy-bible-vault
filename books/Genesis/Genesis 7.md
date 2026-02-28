---
type: chapter
book: Genesis 
book_id: 1 
chapter: 7
verses: 24
---
# Genesis 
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
## Chapter 7
Yahweh said to [[people/Noah|Noah]], "Come with all of your household into the ship, for I have seen your righteousness before me in this generation. ^1

You shall take seven pairs of every clean animal with you, the male and his female.  Of the animals that are not clean, take two, the male and his female. ^2

Also of the birds of the sky, seven and seven, male and female, to keep seed alive on the surface of all the earth. ^3

In seven days, I will cause it to rain on the earth for forty days and forty nights.  Every living thing that I have made, I will destroy from the surface of the ground." ^4

[[people/Noah|Noah]] did everything that Yahweh commanded him. ^5

[[people/Noah|Noah]] was six hundred years old when the flood of waters came on the earth. ^6

[[people/Noah|Noah]] went into the ship with his sons, his wife, and his sons' wives, because of the waters of the flood. ^7

Clean animals, animals that are not clean, birds, and everything that creeps on the ground ^8

went by pairs to [[people/Noah|Noah]] into the ship, male and female, as [[people/YHVH|God]] commanded Noah. ^9

It happened after the seven days, that the waters of the flood came on the earth. ^10

In the six hundredth year of [[people/Noah|Noah]]'s life, in the second month, on the seventeenth day of the month, on the same day all the fountains of the great deep were burst open, and the sky's windows were opened. ^11

The rain was on the earth forty days and forty nights. ^12

In the same day [[people/Noah|Noah]], and [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]], the sons of Noah, and Noah's wife, and the three wives of his sons with them, entered into the ship; ^13

they, and every animal after its kind, all the livestock after their kind, every creeping thing that creeps on the earth after its kind, and every bird after its kind, every bird of every sort. ^14

They went to [[people/Noah|Noah]] into the ship, by pairs of all flesh with the breath of life in them. ^15

Those who went in, went in male and female of all flesh, as [[people/YHVH|God]] commanded him; and Yahweh shut him in. ^16

The flood was forty days on the earth.  The waters increased, and lifted up the ship, and it was lifted up above the earth. ^17

The waters prevailed, and increased greatly on the earth; and the ship floated on the surface of the waters. ^18

The waters prevailed exceedingly on the earth.  All the high mountains that were under the whole sky were covered. ^19

The waters prevailed fifteen cubits upward, and the mountains were covered. ^20

All flesh died that moved on the earth, including birds, livestock, animals, every creeping thing that creeps on the earth, and every man. ^21

All in whose nostrils was the breath of the spirit of life, of all that was on the dry land, died. ^22

Every living thing was destroyed that was on the surface of the ground, including man, livestock, creeping things, and birds of the sky.  They were destroyed from the earth. Only [[people/Noah|Noah]] was left, and those who were with him in the ship. ^23

The waters prevailed on the earth one hundred fifty days. ^24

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