---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 3
verses: 17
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
## Chapter 3
"'If his offering is a sacrifice of peace offerings; if he offers it from the herd, whether male or female, he shall offer it without blemish before Yahweh. ^1

He shall lay his hand on the head of his offering, and kill it at the door of the tent of meeting:  and [[people/Aaron|Aaron]]'s sons the priests shall sprinkle the blood on the altar round about. ^2

He shall offer of the sacrifice of peace offerings an offering made by fire to Yahweh; the fat that covers the innards, and all the fat that is on the innards, ^3

and the two kidneys, and the fat that is on them, which is by the loins, and the cover on the liver, with the kidneys, he shall take away. ^4

[[people/Aaron|Aaron]]'s sons shall burn it on the altar on the burnt offering, which is on the wood that is on the fire:  it is an offering made by fire, of a sweet savor to Yahweh. ^5

"'If his offering for a sacrifice of peace offerings to Yahweh is from the flock; male or female, he shall offer it without blemish. ^6

If he offers a lamb for his offering, then he shall offer it before Yahweh; ^7

and he shall lay his hand on the head of his offering, and kill it before the tent of meeting:  and [[people/Aaron|Aaron]]'s sons shall sprinkle its blood on the altar round about. ^8

He shall offer from the sacrifice of peace offerings an offering made by fire to Yahweh; its fat, the entire tail fat, he shall take away close to the backbone; and the fat that covers the inwards, and all the fat that is on the inwards, ^9

and the two kidneys, and the fat that is on them, which is by the loins, and the cover on the liver, with the kidneys, he shall take away. ^10

The priest shall burn it on the altar:  it is the food of the offering made by fire to Yahweh. ^11

"'If his offering is a goat, then he shall offer it before Yahweh: ^12

and he shall lay his hand on its head, and kill it before the tent of meeting; and the sons of [[people/Aaron|Aaron]] shall sprinkle its blood on the altar round about. ^13

He shall offer from it as his offering, an offering made by fire to Yahweh; the fat that covers the innards, and all the fat that is on the innards, ^14

and the two kidneys, and the fat that is on them, which is by the loins, and the cover on the liver, with the kidneys, he shall take away. ^15

The priest shall burn them on the altar:  it is the food of the offering made by fire, for a sweet savor; all the fat is Yahweh's. ^16

"'It shall be a perpetual statute throughout your generations in all your dwellings, that you shall eat neither fat nor blood.'" ^17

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