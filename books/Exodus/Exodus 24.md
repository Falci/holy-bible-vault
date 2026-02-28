---
type: chapter
book: Exodus 
book_id: 2 
chapter: 24
verses: 18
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
## Chapter 24
He said to [[people/Moses|Moses]], "Come up to Yahweh, you, and [[people/Aaron|Aaron]], [[people/Nadab|Nadab]], and [[people/Abihu|Abihu]], and seventy of the elders of [[people/Jacob|Israel]]; and worship from a distance. ^1

[[people/Moses|Moses]] alone shall come near to Yahweh, but they shall not come near, neither shall the people go up with him." ^2

[[people/Moses|Moses]] came and told the people all the words of Yahweh, and all the ordinances; and all the people answered with one voice, and said, "All the words which Yahweh has spoken will we do." ^3

[[people/Moses|Moses]] wrote all the words of Yahweh, and rose up early in the morning, and built an altar under the mountain, and twelve pillars for the twelve tribes of [[people/Jacob|Israel]]. ^4

He sent young men of the children of [[people/Jacob|Israel]], who offered burnt offerings and sacrificed peace offerings of oxen to Yahweh. ^5

[[people/Moses|Moses]] took half of the blood and put it in basins, and half of the blood he sprinkled on the altar. ^6

He took the book of the covenant and read it in the hearing of the people, and they said, "All that Yahweh has spoken will we do, and be obedient." ^7

[[people/Moses|Moses]] took the blood, and sprinkled it on the people, and said, "Look, this is the blood of the covenant, which Yahweh has made with you concerning all these words." ^8

Then [[people/Moses|Moses]], [[people/Aaron|Aaron]], [[people/Nadab|Nadab]], [[people/Abihu|Abihu]], and seventy of the elders of [[people/Jacob|Israel]] went up. ^9

They saw the [[people/YHVH|God of Israel]].  Under his feet was like a paved work of sapphire{or, lapis lazuli} stone, like the skies for clearness. ^10

He didn't lay his hand on the nobles of the children of [[people/Jacob|Israel]]. They saw [[people/YHVH|God]], and ate and drank. ^11

Yahweh said to [[people/Moses|Moses]], "Come up to me on the mountain, and stay here, and I will give you the tables of stone with the law and the commands that I have written, that you may teach them." ^12

[[people/Moses|Moses]] rose up with [[people/Joshua|Joshua]], his servant, and Moses went up onto [[people/YHVH|God]]'s Mountain. ^13

He said to the elders, "Wait here for us, until we come again to you.  Behold, [[people/Aaron|Aaron]] and [[people/Hur|Hur]] are with you. Whoever is involved in a dispute can go to them." ^14

[[people/Moses|Moses]] went up on the mountain, and the cloud covered the mountain. ^15

The glory of Yahweh settled on Mount Sinai, and the cloud covered it six days.  The seventh day he called to [[people/Moses|Moses]] out of the midst of the cloud. ^16

The appearance of the glory of Yahweh was like devouring fire on the top of the mountain in the eyes of the children of [[people/Jacob|Israel]]. ^17

[[people/Moses|Moses]] entered into the midst of the cloud, and went up on the mountain; and Moses was on the mountain forty days and forty nights. ^18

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