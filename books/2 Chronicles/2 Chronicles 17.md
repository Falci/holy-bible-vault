---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 17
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
## Chapter 17
[[people/Jehoshaphat_3|Jehoshaphat]] his son reigned in his place, and strengthened himself against Israel. ^1

He placed forces in all the fortified cities of Judah, and set garrisons in the land of Judah, and in the cities of Ephraim, which [[people/Asa|Asa]] his father had taken. ^2

Yahweh was with [[people/Jehoshaphat_3|Jehoshaphat]], because he walked in the first ways of his father [[people/David|David]], and didn't seek the Baals, ^3

but sought to the God of his father, and walked in his commandments, and not after the doings of Israel. ^4

Therefore Yahweh established the kingdom in his hand; and all Judah brought to [[people/Jehoshaphat_3|Jehoshaphat]] tribute; and he had riches and honor in abundance. ^5

His heart was lifted up in the ways of Yahweh:  and furthermore he took away the high places and the Asherim out of Judah. ^6

Also in the third year of his reign he sent his princes, even Ben Hail, and [[people/Obadiah_5|Obadiah]], and [[people/Zechariah_9|Zechariah]], and [[people/Nethanel_6|Nethanel]], and [[people/Micaiah_3|Micaiah]], to teach in the cities of Judah; ^7

and with them the Levites, even [[people/Shemaiah_10|Shemaiah]], and [[people/Nethaniah_3|Nethaniah]], and [[people/Zebadiah_6|Zebadiah]], and [[people/Asahel_2|Asahel]], and [[people/Shemiramoth_2|Shemiramoth]], and [[people/Jehonathan|Jehonathan]], and [[people/Adonijah_2|Adonijah]], and [[people/Tobijah|Tobijah]], and [[people/Tobadonijah|Tobadonijah]], the Levites; and with them [[people/Elishama_5|Elishama]] and [[people/Jehoram_3|Jehoram]], the priests. ^8

They taught in Judah, having the book of the law of Yahweh with them; and they went about throughout all the cities of Judah, and taught among the people. ^9

The fear of Yahweh fell on all the kingdoms of the lands that were round about Judah, so that they made no war against [[people/Jehoshaphat_3|Jehoshaphat]]. ^10

Some of the Philistines brought [[people/Jehoshaphat_3|Jehoshaphat]] presents, and silver for tribute; the Arabians also brought him flocks, seven thousand and seven hundred rams, and seven thousand and seven hundred male goats. ^11

[[people/Jehoshaphat_3|Jehoshaphat]] grew great exceedingly; and he built in Judah castles and cities of store. ^12

He had many works in the cities of Judah; and men of war, mighty men of valor, in Jerusalem. ^13

This was the numbering of them according to their fathers' houses: Of Judah, the captains of thousands:  [[people/Adnah_2|Adnah]] the captain, and with him mighty men of valor three hundred thousand; ^14

and next to him Jehohanan the captain, and with him two hundred eighty thousand; ^15

and next to him [[people/Amasiah|Amasiah]] the son of [[people/Zichri_8|Zichri]], who willingly offered himself to Yahweh; and with him two hundred thousand mighty men of valor. ^16

Of Benjamin:  [[people/Eliada_3|Eliada]] a mighty man of valor, and with him two hundred thousand armed with bow and shield; ^17

and next to him [[people/Jehozabad_3|Jehozabad]] and with him one hundred eighty thousand ready prepared for war. ^18

These were those who waited on the king, besides those whom the king put in the fortified cities throughout all Judah. ^19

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