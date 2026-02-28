---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 15
verses: 19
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
## Chapter 15
The Spirit of [[people/YHVH|God]] came on [[people/Azariah_8|Azariah]] the son of [[people/Oded|Oded]]: ^1

and he went out to meet [[people/Asa|Asa]], and said to him, Hear you me, Asa, and all Judah and Benjamin:  Yahweh is with you, while you are with him; and if you seek him, he will be found of you; but if you forsake him, he will forsake you. ^2

Now for a long season Israel was without the true [[people/YHVH|God]], and without a teaching priest, and without law: ^3

But when in their distress they turned to Yahweh, the God of Israel, and sought him, he was found of them. ^4

In those times there was no peace to him who went out, nor to him who came in; but great vexations were on all the inhabitants of the lands. ^5

They were broken in pieces, nation against nation, and city against city; for [[people/YHVH|God]] did vex them with all adversity. ^6

But be you strong, and don't let your hands be slack; for your work shall be rewarded. ^7

When [[people/Asa|Asa]] heard these words, and the prophecy of [[people/Oded|Oded]] the prophet, he took courage, and put away the abominations out of all the land of Judah and Benjamin, and out of the cities which he had taken from the hill country of Ephraim; and he renewed the altar of Yahweh, that was before the porch of Yahweh. ^8

He gathered all Judah and Benjamin, and those who sojourned with them out of Ephraim and Manasseh, and out of Simeon: for they fell to him out of Israel in abundance, when they saw that Yahweh his God was with him. ^9

So they gathered themselves together at Jerusalem in the third month, in the fifteenth year of the reign of [[people/Asa|Asa]]. ^10

They sacrificed to Yahweh in that day, of the spoil which they had brought, seven hundred oxen and seven thousand sheep. ^11

They entered into the covenant to seek Yahweh, the God of their fathers, with all their heart and with all their soul; ^12

and that whoever would not seek Yahweh, the God of Israel, should be put to death, whether small or great, whether man or woman. ^13

They swore to Yahweh with a loud voice, and with shouting, and with trumpets, and with cornets. ^14

All Judah rejoiced at the oath; for they had sworn with all their heart, and sought him with their whole desire; and he was found of them:  and Yahweh gave them rest round about. ^15

Also Maacah, the mother of [[people/Asa|Asa]] the king, he removed from being queen, because she had made an abominable image for an Asherah; and Asa cut down her image, and made dust of it, and burnt it at the brook Kidron. ^16

But the high places were not taken away out of Israel: nevertheless the heart of [[people/Asa|Asa]] was perfect all his days. ^17

He brought into the house of [[people/YHVH|God]] the things that his father had dedicated, and that he himself had dedicated, silver, and gold, and vessels. ^18

There was no more war to the five and thirtieth year of the reign of [[people/Asa|Asa]]. ^19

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