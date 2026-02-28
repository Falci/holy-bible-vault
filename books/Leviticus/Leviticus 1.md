---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 1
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
## Chapter 1
Yahweh called to [[people/Moses|Moses]], and spoke to him out of the Tent of Meeting, saying, ^1

"Speak to the children of [[people/Jacob|Israel]], and tell them, 'When anyone of you offers an offering to Yahweh, you shall offer your offering of the livestock, from the herd and from the flock. ^2

"'If his offering is a burnt offering from the herd, he shall offer a male without blemish.  He shall offer it at the door of the Tent of Meeting, that he may be accepted before Yahweh. ^3

He shall lay his hand on the head of the burnt offering, and it shall be accepted for him to make atonement for him. ^4

He shall kill the bull before Yahweh.  [[people/Aaron|Aaron]]'s sons, the priests, shall present the blood and sprinkle the blood around on the altar that is at the door of the Tent of Meeting. ^5

He shall flay the burnt offering, and cut it into pieces. ^6

The sons of [[people/Aaron|Aaron]] the priest shall put fire on the altar, and lay wood in order on the fire; ^7

and [[people/Aaron|Aaron]]'s sons, the priests, shall lay the pieces, the head, and the fat in order on the wood that is on the fire which is on the altar; ^8

but its innards and its legs he shall wash with water. The priest shall burn the whole on the altar, for a burnt offering, an offering made by fire, of a sweet savor to Yahweh. ^9

"'If his offering is from the flock, from the sheep, or from the goats, for a burnt offering, he shall offer a male without blemish. ^10

He shall kill it on the north side of the altar before Yahweh. [[people/Aaron|Aaron]]'s sons, the priests, shall sprinkle its blood around on the altar. ^11

He shall cut it into its pieces, with its head and its fat. The priest shall lay them in order on the wood that is on the fire which is on the altar, ^12

but the innards and the legs he shall wash with water. The priest shall offer the whole, and burn it on the altar. It is a burnt offering, an offering made by fire, of a sweet savor to Yahweh. ^13

"'If his offering to Yahweh is a burnt offering of birds, then he shall offer his offering of turtledoves, or of young pigeons. ^14

The priest shall bring it to the altar, and wring off its head, and burn it on the altar; and its blood shall be drained out on the side of the altar; ^15

and he shall take away its crop with its filth, and cast it beside the altar on the east part, in the place of the ashes. ^16

He shall tear it by its wings, but shall not divide it apart. The priest shall burn it on the altar, on the wood that is on the fire.  It is a burnt offering, an offering made by fire, of a sweet savor to Yahweh. ^17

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