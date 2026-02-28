---
type: chapter
book: Amos 
book_id: 30 
chapter: 7
verses: 17
---
# Amos 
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
Thus the Lord Yahweh showed me:  and behold, he formed locusts in the beginning of the shooting up of the latter growth; and behold, it was the latter growth after the king's harvest. ^1

It happened that, when they made an end of eating the grass of the land, then I said, "Lord Yahweh, forgive, I beg you! How could Jacob stand?  For he is small." ^2

Yahweh relented concerning this.  "It shall not be," says Yahweh. ^3

Thus the Lord Yahweh showed me and behold, the Lord Yahweh called for judgment by fire; and it dried up the great deep, and would have devoured the land. ^4

Then I said, "Lord Yahweh, stop, I beg you!  How could Jacob stand? For he is small." ^5

Yahweh relented concerning this.  "This also shall not be," says the Lord Yahweh. ^6

Thus he showed me and behold, the [[people/YHVH|Lord]] stood beside a wall made by a plumb line, with a plumb line in his hand. ^7

Yahweh said to me, "[[people/Amos|Amos]], what do you see?"  I said, "A plumb line." Then the [[people/YHVH|Lord]] said, "Behold, I will set a plumb line in the midst of my people Israel.  I will not again pass by them any more. ^8

The high places of Isaac will be desolate, the sanctuaries of Israel will be laid waste; and I will rise against the house of [[people/Jeroboam_2|Jeroboam]] with the sword." ^9

Then [[people/Amaziah_3|Amaziah]] the priest of Bethel sent to [[people/Jeroboam_2|Jeroboam]] king of Israel, saying, "[[people/Amos|Amos]] has conspired against you in the midst of the house of Israel.  The land is not able to bear all his words. ^10

For [[people/Amos|Amos]] says, '[[people/Jeroboam_2|Jeroboam]] will die by the sword, and Israel shall surely be led away captive out of his land.'" ^11

[[people/Amaziah_3|Amaziah]] also said to [[people/Amos|Amos]], "You seer, go, flee away into the land of Judah, and there eat bread, and prophesy there: ^12

but don't prophesy again any more at Bethel; for it is the king's sanctuary, and it is a royal house!" ^13

Then [[people/Amos|Amos]] answered [[people/Amaziah_3|Amaziah]], "I was no prophet, neither was I a prophet's son; but I was a herdsman, and a farmer of sycamore figs; ^14

and Yahweh took me from following the flock, and Yahweh said to me, 'Go, prophesy to my people Israel.' ^15

Now therefore listen to the word of Yahweh:  'You say, Don't prophesy against Israel, and don't preach against the house of [[people/Isaac|Isaac]].' ^16

Therefore thus says Yahweh:  'Your wife shall be a prostitute in the city, and your sons and your daughters shall fall by the sword, and your land shall be divided by line; and you yourself shall die in a land that is unclean, and Israel shall surely be led away captive out of his land.'" ^17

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