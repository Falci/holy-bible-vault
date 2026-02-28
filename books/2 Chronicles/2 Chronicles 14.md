---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 14
verses: 15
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
## Chapter 14
So [[people/Abijam|Abijah]] slept with his fathers, and they buried him in the city of [[people/David|David]]; and [[people/Asa|Asa]] his son reigned in his place. In his days the land was quiet ten years. ^1

[[people/Asa|Asa]] did that which was good and right in the eyes of Yahweh his God: ^2

for he took away the foreign altars, and the high places, and broke down the pillars, and hewed down the Asherim, ^3

and commanded Judah to seek Yahweh, the God of their fathers, and to do the law and the commandment. ^4

Also he took away out of all the cities of Judah the high places and the sun images:  and the kingdom was quiet before him. ^5

He built fortified cities in Judah; for the land was quiet, and he had no war in those years, because Yahweh had given him rest. ^6

For he said to Judah, Let us build these cities, and make about them walls, and towers, gates, and bars; the land is yet before us, because we have sought Yahweh our God; we have sought him, and he has given us rest on every side. So they built and prospered. ^7

[[people/Asa|Asa]] had an army that bore bucklers and spears, out of Judah three hundred thousand; and out of Benjamin, that bore shields and drew bows, two hundred eighty thousand: all these were mighty men of valor. ^8

There came out against them [[people/Zerah_6|Zerah]] the Ethiopian with an army of a million troops, and three hundred chariots; and he came to Mareshah. ^9

Then [[people/Asa|Asa]] went out to meet him, and they set the battle in array in the valley of Zephathah at Mareshah. ^10

[[people/Asa|Asa]] cried to Yahweh his [[people/YHVH|God]], and said, Yahweh, there is none besides you to help, between the mighty and him who has no strength: help us, Yahweh our God; for we rely on you, and in your name are we come against this multitude.  Yahweh, you are our God; don't let man prevail against you. ^11

So Yahweh struck the Ethiopians before [[people/Asa|Asa]], and before Judah; and the Ethiopians fled. ^12

[[people/Asa|Asa]] and the people who were with him pursued them to Gerar: and there fell of the Ethiopians so many that they could not recover themselves; for they were destroyed before Yahweh, and before his army; and they carried away very much booty. ^13

They struck all the cities round about Gerar; for the fear of Yahweh came on them:  and they despoiled all the cities; for there was much spoil in them. ^14

They struck also the tents of livestock, and carried away sheep in abundance, and camels, and returned to Jerusalem. ^15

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