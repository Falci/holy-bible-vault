---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 42
verses: 20
---
# Ezekiel 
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
## Chapter 42
Then he brought me forth into the outer court, the way toward the north:  and he brought me into the chamber that was over against the separate place, and which was over against the building toward the north. ^1

Before the length of one hundred cubits was the north door, and the breadth was fifty cubits. ^2

Over against the twenty [cubits] which belonged to the inner court, and over against the pavement which belonged to the outer court, was gallery against gallery in the third story. ^3

Before the chambers was a walk of ten cubits' breadth inward, a way of one cubit; and their doors were toward the north. ^4

Now the upper chambers were shorter; for the galleries took away from these, more than from the lower and the middle, in the building. ^5

For they were in three stories, and they didn't have pillars as the pillars of the courts:  therefore [the uppermost] was straitened more than the lowest and the middle from the ground. ^6

The wall that was outside by the side of the chambers, toward the outer court before the chambers, the length of it was fifty cubits. ^7

For the length of the chambers that were in the outer court was fifty cubits:  and behold, before the temple were one hundred cubits. ^8

From under these chambers was the entry on the east side, as one goes into them from the outer court. ^9

In the thickness of the wall of the court toward the east, before the separate place, and before the building, there were chambers. ^10

The way before them was like the appearance of [the way of] the chambers which were toward the north; according to their length so was their breadth:  and all their exits were both according to their fashions, and according to their doors. ^11

According to the doors of the chambers that were toward the south was a door at the head of the way, even the way directly before the wall toward the east, as one enters into them. ^12

Then said he to me, The north chambers and the south chambers, which are before the separate place, they are the holy chambers, where the priests who are near to Yahweh shall eat the most holy things:  there shall they lay the most holy things, and the meal offering, and the sin offering, and the trespass offering; for the place is holy. ^13

When the priests enter in, then shall they not go out of the holy place into the outer court, but there they shall lay their garments in which they minister; for they are holy: and they shall put on other garments, and shall approach to that which pertains to the people. ^14

Now when he had made an end of measuring the inner house, he brought me forth by the way of the gate whose prospect is toward the east, and measured it round about. ^15

He measured on the east side with the measuring reed five hundred reeds, with the measuring reed round about. ^16

He measured on the north side five hundred reeds with the measuring reed round about. ^17

He measured on the south side five hundred reeds with the measuring reed. ^18

He turned about to the west side, and measured five hundred reeds with the measuring reed. ^19

He measured it on the four sides:  it had a wall round about, the length five hundred, and the breadth five hundred, to make a separation between that which was holy and that which was common. ^20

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