---
type: chapter
book: Ezra 
book_id: 15 
chapter: 1
verses: 11
---
# Ezra 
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
## Chapter 1
Now in the first year of [[people/Cyrus|Cyrus]] king of Persia, that the word of Yahweh by the mouth of [[people/Jeremiah_6|Jeremiah]] might be accomplished, Yahweh stirred up the spirit of Cyrus king of Persia, so that he made a proclamation throughout all his kingdom, and [put it] also in writing, saying, ^1

Thus says [[people/Cyrus|Cyrus]] king of Persia, All the kingdoms of the earth has Yahweh, the [[people/YHVH|God of heaven]], given me; and he has charged me to build him a house in Jerusalem, which is in Judah. ^2

Whoever there is among you of all his people, his [[people/YHVH|God]] be with him, and let him go up to Jerusalem, which is in Judah, and build the house of Yahweh, the God of Israel (he is God), which is in Jerusalem. ^3

Whoever is left, in any place where he sojourns, let the men of his place help him with silver, and with gold, and with goods, and with animals, besides the freewill offering for the house of [[people/YHVH|God]] which is in Jerusalem. ^4

Then rose up the heads of fathers' [houses] of Judah and Benjamin, and the priests, and the Levites, even all whose spirit [[people/YHVH|God]] had stirred to go up to build the house of Yahweh which is in Jerusalem. ^5

All those who were round about them strengthened their hands with vessels of silver, with gold, with goods, and with animals, and with precious things, besides all that was willingly offered. ^6

Also Cyrus the king brought forth the vessels of the house of Yahweh, which [[people/Nebuchadnezzar|Nebuchadnezzar]] had brought forth out of Jerusalem, and had put in the house of his gods; ^7

even those did [[people/Cyrus|Cyrus]] king of Persia bring forth by the hand of [[people/Mithredath|Mithredath]] the treasurer, and numbered them to [[people/Sheshbazzar|Sheshbazzar]], the prince of Judah. ^8

This is the number of them:  thirty platters of gold, one thousand platters of silver, twenty-nine knives, ^9

thirty bowls of gold, silver bowls of a second sort four hundred and ten, and other vessels one thousand. ^10

All the vessels of gold and of silver were five thousand and four hundred.  All these did [[people/Sheshbazzar|Sheshbazzar]] bring up, when they of the captivity were brought up from Babylon to Jerusalem. ^11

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