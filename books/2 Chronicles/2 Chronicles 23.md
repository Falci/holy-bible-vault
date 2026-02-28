---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 23
verses: 21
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
## Chapter 23
In the seventh year [[people/Jehoiada_2|Jehoiada]] strengthened himself, and took the captains of hundreds, [[people/Azariah_10|Azariah]] the son of [[people/Jeroham_6|Jeroham]], and [[people/Ishmael_5|Ishmael]] the son of Jehohanan, and [[people/Azariah_11|Azariah]] the son of [[people/Obed_5|Obed]], and [[people/Maaseiah_2|Maaseiah]] the son of [[people/Adaiah_5|Adaiah]], and [[people/Elishaphat|Elishaphat]] the son of [[people/Zichri_9|Zichri]], into covenant with him. ^1

They went about in Judah, and gathered the Levites out of all the cities of Judah, and the heads of fathers' [houses] of Israel, and they came to Jerusalem. ^2

All the assembly made a covenant with the king in the house of [[people/YHVH|God]]. He said to them, Behold, the king's son shall reign, as Yahweh has spoken concerning the sons of [[people/David|David]]. ^3

This is the thing that you shall do:  a third part of you, who come in on the Sabbath, of the priests and of the Levites, shall be porters of the thresholds; ^4

and a third part shall be at the king's house; and a third part at the gate of the foundation:  and all the people shall be in the courts of the house of Yahweh. ^5

But let none come into the house of Yahweh, save the priests, and those who minister of the Levites; they shall come in, for they are holy:  but all the people shall keep the charge of Yahweh. ^6

The Levites shall compass the king round about, every man with his weapons in his hand; and whoever comes into the house, let him be slain:  and be you with the king when he comes in, and when he goes out. ^7

So the Levites and all Judah did according to all that [[people/Jehoiada_2|Jehoiada]] the priest commanded:  and they took every man his men, those who were to come in on the Sabbath; with those who were to go out on the Sabbath; for Jehoiada the priest didn't dismiss the shift. ^8

[[people/Jehoiada_2|Jehoiada]] the priest delivered to the captains of hundreds the spears, and bucklers, and shields, that had been king David's, which were in the house of [[people/YHVH|God]]. ^9

He set all the people, every man with his weapon in his hand, from the right side of the house to the left side of the house, along by the altar and the house, by the king round about. ^10

Then they brought out the king's son, and put the crown on him, and [gave him] the testimony, and made him king: and [[people/Jehoiada_2|Jehoiada]] and his sons anointed him; and they said, [Long] live the king. ^11

When [[people/Athaliah|Athaliah]] heard the noise of the people running and praising the king, she came to the people into the house of Yahweh: ^12

and she looked, and, behold, the king stood by his pillar at the entrance, and the captains and the trumpets by the king; and all the people of the land rejoiced, and blew trumpets; the singers also [played] on instruments of music, and led the singing of praise.  Then [[people/Athaliah|Athaliah]] tore her clothes, and said, Treason! treason! ^13

[[people/Jehoiada_2|Jehoiada]] the priest brought out the captains of hundreds who were set over the army, and said to them, Have her forth between the ranks; and whoever follows her, let him be slain with the sword: for the priest said, Don't kill her in the house of Yahweh. ^14

So they made way for her; and she went to the entrance of the horse gate to the king's house:  and they killed her there. ^15

[[people/Jehoiada_2|Jehoiada]] made a covenant between himself, and all the people, and the king, that they should be Yahweh's people. ^16

All the people went to the house of Baal, and broke it down, and broke his altars and his images in pieces, and killed [[people/Mattan|Mattan]] the priest of Baal before the altars. ^17

[[people/Jehoiada_2|Jehoiada]] appointed the officers of the house of Yahweh under the hand of the priests the Levites, whom [[people/David|David]] had distributed in the house of Yahweh, to offer the burnt offerings of Yahweh, as it is written in the law of [[people/Moses|Moses]], with rejoicing and with singing, according to the order of David. ^18

He set the porters at the gates of the house of Yahweh, that no one who was unclean in anything should enter in. ^19

He took the captains of hundreds, and the nobles, and the governors of the people, and all the people of the land, and brought down the king from the house of Yahweh: and they came through the upper gate to the king's house, and set the king on the throne of the kingdom. ^20

So all the people of the land rejoiced, and the city was quiet. [[people/Athaliah|Athaliah]] they had slain with the sword. ^21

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