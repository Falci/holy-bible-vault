---
type: chapter
book: Genesis 
book_id: 1 
chapter: 13
verses: 18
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
## Chapter 13
[[people/Abram|Abram]] went up out of Egypt:  he, his wife, all that he had, and [[people/Lot|Lot]] with him, into the South. ^1

[[people/Abram|Abram]] was very rich in livestock, in silver, and in gold. ^2

He went on his journeys from the South even to Bethel, to the place where his tent had been at the beginning, between Bethel and Ai, ^3

to the place of the altar, which he had made there at the first. There [[people/Abram|Abram]] called on the name of Yahweh. ^4

[[people/Lot|Lot]] also, who went with [[people/Abram|Abram]], had flocks, and herds, and tents. ^5

The land was not able to bear them, that they might live together: for their substance was great, so that they could not live together. ^6

There was a strife between the herdsmen of [[people/Abram|Abram]]'s livestock and the herdsmen of [[people/Lot|Lot]]'s livestock:  and the Canaanite and the Perizzite lived in the land at that time. ^7

[[people/Abram|Abram]] said to [[people/Lot|Lot]], "Please, let there be no strife between me and you, and between my herdsmen and your herdsmen; for we are relatives. ^8

Isn't the whole land before you?  Please separate yourself from me. If you go to the left hand, then I will go to the right. Or if you go to the right hand, then I will go to the left." ^9

[[people/Lot|Lot]] lifted up his eyes, and saw all the plain of the Jordan, that it was well-watered everywhere, before Yahweh destroyed Sodom and Gomorrah, like the garden of Yahweh, like the land of Egypt, as you go to Zoar. ^10

So [[people/Lot|Lot]] chose the Plain of the Jordan for himself. Lot traveled east, and they separated themselves the one from the other. ^11

[[people/Abram|Abram]] lived in the land of Canaan, and [[people/Lot|Lot]] lived in the cities of the plain, and moved his tent as far as Sodom. ^12

Now the men of Sodom were exceedingly wicked and sinners against Yahweh. ^13

Yahweh said to [[people/Abram|Abram]], after [[people/Lot|Lot]] was separated from him, "Now, lift up your eyes, and look from the place where you are, northward and southward and eastward and westward, ^14

for all the land which you see, I will give to you, and to your offspring forever. ^15

I will make your offspring as the dust of the earth, so that if a man can number the dust of the earth, then your seed may also be numbered. ^16

Arise, walk through the land in the length of it and in the breadth of it; for I will give it to you." ^17

[[people/Abram|Abram]] moved his tent, and came and lived by the oaks of Mamre, which are in Hebron, and built an altar there to Yahweh. ^18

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