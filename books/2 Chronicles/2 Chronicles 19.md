---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 19
verses: 11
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
## Chapter 19
[[people/Jehoshaphat_3|Jehoshaphat]] the king of Judah returned to his house in peace to Jerusalem. ^1

[[people/Jehu|Jehu]] the son of [[people/Hanani|Hanani]] the seer went out to meet him, and said to king Jehoshaphat, Should you help the wicked, and love those who hate Yahweh? for this thing wrath is on you from before Yahweh. ^2

Nevertheless there are good things found in you, in that you have put away the Asheroth out of the land, and have set your heart to seek [[people/YHVH|God]]. ^3

[[people/Jehoshaphat_3|Jehoshaphat]] lived at Jerusalem:  and he went out again among the people from Beersheba to the hill country of Ephraim, and brought them back to Yahweh, the God of their fathers. ^4

He set judges in the land throughout all the fortified cities of Judah, city by city, ^5

and said to the judges, Consider what you do:  for you don't judge for man, but for Yahweh; and [he is] with you in the judgment. ^6

Now therefore let the fear of Yahweh be on you; take heed and do it: for there is no iniquity with Yahweh our God, nor respect of persons, nor taking of bribes. ^7

Moreover in Jerusalem did [[people/Jehoshaphat_3|Jehoshaphat]] set of the Levites and the priests, and of the heads of the fathers' [houses] of Israel, for the judgment of Yahweh, and for controversies. They returned to Jerusalem. ^8

He charged them, saying, Thus shall you do in the fear of Yahweh, faithfully, and with a perfect heart. ^9

Whenever any controversy shall come to you from your brothers who dwell in their cities, between blood and blood, between law and commandment, statutes and ordinances, you shall warn them, that they not be guilty towards Yahweh, and so wrath come on you and on your brothers:  this do, and you shall not be guilty. ^10

Behold, [[people/Amariah_2|Amariah]] the chief priest is over you in all matters of Yahweh; and [[people/Zebadiah_7|Zebadiah]] the son of [[people/Ishmael_4|Ishmael]], the ruler of the house of Judah, in all the king's matters: also the Levites shall be officers before you. Deal courageously, and Yahweh be with the good. ^11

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