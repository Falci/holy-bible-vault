---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 8
verses: 18
---
# 2 Chronicles 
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
## Chapter 8
It happened at the end of twenty years, in which [[people/Solomon|Solomon]] had built the house of Yahweh, and his own house, ^1

that the cities which [[people/Hiram|Huram]] had given to Solomon, Solomon built them, and caused the children of [[people/Jacob|Israel]] to dwell there. ^2

[[people/Solomon|Solomon]] went to Hamath Zobah, and prevailed against it. ^3

He built Tadmor in the wilderness, and all the storage cities, which he built in Hamath. ^4

Also he built Beth Horon the upper, and Beth Horon the lower, fortified cities, with walls, gates, and bars; ^5

and Baalath, and all the storage cities that [[people/Solomon|Solomon]] had, and all the cities for his chariots, and the cities for his horsemen, and all that Solomon desired to build for his pleasure in Jerusalem, and in Lebanon, and in all the land of his dominion. ^6

As for all the people who were left of the Hittites, and the Amorites, and the Perizzites, and the Hivites, and the Jebusites, who were not of Israel; ^7

of their children who were left after them in the land, whom the children of [[people/Jacob|Israel]] didn't consume, of them did [[people/Solomon|Solomon]] conscripted forced labor to this day. ^8

But of the children of [[people/Jacob|Israel]] did [[people/Solomon|Solomon]] make no servants for his work; but they were men of war, and chief of his captains, and rulers of his chariots and of his horsemen. ^9

These were the chief officers of king Solomon, even two-hundred fifty, who ruled over the people. ^10

[[people/Solomon|Solomon]] brought up the daughter of [[people/Pharaoh_5|Pharaoh]] out of the city of [[people/David|David]] to the house that he had built for her; for he said, My wife shall not dwell in the house of David king of Israel, because the places where the ark of Yahweh has come are holy. ^11

Then [[people/Solomon|Solomon]] offered burnt offerings to Yahweh on the altar of Yahweh, which he had built before the porch, ^12

even as the duty of every day required, offering according to the commandment of [[people/Moses|Moses]], on the Sabbaths, and on the new moons, and on the set feasts, three times in the year, [even] in the feast of unleavened bread, and in the feast of weeks, and in the feast of tents. ^13

He appointed, according to the ordinance of [[people/David|David]] his father, the divisions of the priests to their service, and the Levites to their offices, to praise, and to minister before the priests, as the duty of every day required; the doorkeepers also by their divisions at every gate: for so had David the [[people/David|man of God]] commanded. ^14

They didn't depart from the commandment of the king to the priests and Levites concerning any matter, or concerning the treasures. ^15

Now all the work of [[people/Solomon|Solomon]] was prepared to the day of the foundation of the house of Yahweh, and until it was finished. [So] the house of Yahweh was completed. ^16

Then went [[people/Solomon|Solomon]] to Ezion Geber, and to Eloth, on the seashore in the land of Edom. ^17

[[people/Hiram|Huram]] sent him ships and servants who had knowledge of the sea by the hands of his servants; and they came with the servants of [[people/Solomon|Solomon]] to Ophir, and fetched from there four hundred fifty talents of gold, and brought them to king Solomon. ^18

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