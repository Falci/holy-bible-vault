---
type: chapter
book: Exodus 
book_id: 2 
chapter: 13
verses: 22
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
## Chapter 13
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

"Sanctify to me all of the firstborn, whatever opens the womb among the children of [[people/Jacob|Israel]], both of man and of animal. It is mine." ^2

[[people/Moses|Moses]] said to the people, "Remember this day, in which you came out from Egypt, out of the house of bondage; for by strength of hand Yahweh brought you out from this place. No leavened bread shall be eaten. ^3

This day you go forth in the month Abib. ^4

It shall be, when Yahweh shall bring you into the land of the Canaanite, and the Hittite, and the Amorite, and the Hivite, and the Jebusite, which he swore to your fathers to give you, a land flowing with milk and honey, that you shall keep this service in this month. ^5

Seven days you shall eat unleavened bread, and in the seventh day shall be a feast to Yahweh. ^6

Unleavened bread shall be eaten throughout the seven days; and no leavened bread shall be seen with you, neither shall there be yeast seen with you, in all your borders. ^7

You shall tell your son in that day, saying, 'It is because of that which Yahweh did for me when I came forth out of Egypt.' ^8

It shall be for a sign to you on your hand, and for a memorial between your eyes, that the law of Yahweh may be in your mouth; for with a strong hand Yahweh has brought you out of Egypt. ^9

You shall therefore keep this ordinance in its season from year to year. ^10

"It shall be, when Yahweh shall bring you into the land of the Canaanite, as he swore to you and to your fathers, and shall give it you, ^11

that you shall set apart to Yahweh all that opens the womb, and every firstborn which you have that comes from an animal. The males shall be Yahweh's. ^12

Every firstborn of a donkey you shall redeem with a lamb; and if you will not redeem it, then you shall break its neck; and you shall redeem all the firstborn of man among your sons. ^13

It shall be, when your son asks you in time to come, saying, 'What is this?' that you shall tell him, 'By strength of hand Yahweh brought us out from Egypt, from the house of bondage; ^14

and it happened, when [[people/Pharaoh_4|Pharaoh]] would hardly let us go, that Yahweh killed all the firstborn in the land of Egypt, both the firstborn of man, and the firstborn of animal. Therefore I sacrifice to Yahweh all that opens the womb, being males; but all the firstborn of my sons I redeem.' ^15

It shall be for a sign on your hand, and for symbols between your eyes:  for by strength of hand Yahweh brought us forth out of Egypt." ^16

It happened, when [[people/Pharaoh_4|Pharaoh]] had let the people go, that [[people/YHVH|God]] didn't lead them by the way of the land of the Philistines, although that was near; for God said, "Lest perhaps the people change their minds when they see war, and they return to Egypt;" ^17

but [[people/YHVH|God]] led the people around by the way of the wilderness by the Red Sea{or, Sea of Reeds}; and the children of [[people/Jacob|Israel]] went up armed out of the land of Egypt. ^18

[[people/Moses|Moses]] took the bones of [[people/Joseph|Joseph]] with him, for he had made the children of [[people/Jacob|Israel]] swear, saying, "[[people/YHVH|God]] will surely visit you, and you shall carry up my bones away from here with you." ^19

They took their journey from Succoth, and encamped in Etham, in the edge of the wilderness. ^20

Yahweh went before them by day in a pillar of cloud, to lead them on their way, and by night in a pillar of fire, to give them light, that they might go by day and by night: ^21

the pillar of cloud by day, and the pillar of fire by night, didn't depart from before the people. ^22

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