---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 9
verses: 24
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
## Chapter 9
It happened on the eighth day, that [[people/Moses|Moses]] called [[people/Aaron|Aaron]] and his sons, and the elders of [[people/Jacob|Israel]]; ^1

and he said to [[people/Aaron|Aaron]], "Take a calf from the herd for a sin offering, and a ram for a burnt offering, without blemish, and offer them before Yahweh. ^2

You shall speak to the children of [[people/Jacob|Israel]], saying, 'Take a male goat for a sin offering; and a calf and a lamb, both a year old, without blemish, for a burnt offering; ^3

and an ox and a ram for peace offerings, to sacrifice before Yahweh; and a meal offering mixed with oil: for today Yahweh appears to you.'" ^4

They brought what [[people/Moses|Moses]] commanded before the Tent of Meeting: and all the congregation drew near and stood before Yahweh. ^5

[[people/Moses|Moses]] said, "This is the thing which Yahweh commanded that you should do:  and the glory of Yahweh shall appear to you." ^6

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], "Draw near to the altar, and offer your sin offering, and your burnt offering, and make atonement for yourself, and for the people; and offer the offering of the people, and make atonement for them; as Yahweh commanded." ^7

So [[people/Aaron|Aaron]] drew near to the altar, and killed the calf of the sin offering, which was for himself. ^8

The sons of [[people/Aaron|Aaron]] presented the blood to him; and he dipped his finger in the blood, and put it on the horns of the altar, and poured out the blood at the base of the altar: ^9

but the fat, and the kidneys, and the cover from the liver of the sin offering, he burned upon the altar; as Yahweh commanded [[people/Moses|Moses]]. ^10

The flesh and the skin he burned with fire outside the camp. ^11

He killed the burnt offering; and [[people/Aaron|Aaron]]'s sons delivered the blood to him, and he sprinkled it on the altar round about. ^12

They delivered the burnt offering to him, piece by piece, and the head:  and he burned them upon the altar. ^13

He washed the innards and the legs, and burned them on the burnt offering on the altar. ^14

He presented the people's offering, and took the goat of the sin offering which was for the people, and killed it, and offered it for sin, like the first. ^15

He presented the burnt offering, and offered it according to the ordinance. ^16

He presented the meal offering, and filled his hand from there, and burned it upon the altar, besides the burnt offering of the morning. ^17

He also killed the ox and the ram, the sacrifice of peace offerings, which was for the people:  and [[people/Aaron|Aaron]]'s sons delivered to him the blood, which he sprinkled on the altar round about, ^18

and the fat of the ox and of the ram, the fat tail, and that which covers the innards, and the kidneys, and the cover of the liver: ^19

and they put the fat upon the breasts, and he burned the fat on the altar: ^20

and the breasts and the right thigh [[people/Aaron|Aaron]] waved for a wave offering before Yahweh, as [[people/Moses|Moses]] commanded. ^21

[[people/Aaron|Aaron]] lifted up his hands toward the people, and blessed them; and he came down from offering the sin offering, and the burnt offering, and the peace offerings. ^22

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] went into the Tent of Meeting, and came out, and blessed the people:  and the glory of Yahweh appeared to all the people. ^23

There came forth fire from before Yahweh, and consumed the burnt offering and the fat upon the altar:  and when all the people saw it, they shouted, and fell on their faces. ^24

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