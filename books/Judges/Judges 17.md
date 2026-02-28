---
type: chapter
book: Judges 
book_id: 7 
chapter: 17
verses: 13
---
# Judges 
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
There was a man of the hill country of Ephraim, whose name was [[people/Micah|Micah]]. ^1

He said to his mother, The eleven hundred [pieces] of silver that were taken from you, about which you did utter a curse, and did also speak it in my ears, behold, the silver is with me; I took it.  His mother said, Blessed be my son of Yahweh. ^2

He restored the eleven hundred [pieces] of silver to his mother; and his mother said, I most certainly dedicate the silver to Yahweh from my hand for my son, to make an engraved image and a molten image:  now therefore I will restore it to you. ^3

When he restored the money to his mother, his mother took two hundred [pieces] of silver, and gave them to the founder, who made of it an engraved image and a molten image: and it was in the house of [[people/Micah|Micah]]. ^4

The man [[people/Micah|Micah]] had a house of gods, and he made an ephod, and teraphim, and consecrated one of his sons, who became his priest. ^5

In those days there was no king in Israel:  every man did that which was right in his own eyes. ^6

There was a young man out of Bethlehem [[people/Judah|Judah]], of the family of Judah, who was a Levite; and he sojourned there. ^7

The man departed out of the city, out of Bethlehem Judah, to sojourn where he could find [a place], and he came to the hill country of Ephraim to the house of [[people/Micah|Micah]], as he traveled. ^8

[[people/Micah|Micah]] said to him, Whence come you?  He said to him, I am a Levite of Bethlehem Judah, and I go to sojourn where I may find [a place]. ^9

[[people/Micah|Micah]] said to him, Dwell with me, and be to me a father and a priest, and I will give you ten [pieces] of silver by the year, and a suit of clothing, and your food. So the Levite went in. ^10

The Levite was content to dwell with the man; and the young man was to him as one of his sons. ^11

[[people/Micah|Micah]] consecrated the Levite, and the young man became his priest, and was in the house of Micah. ^12

Then said [[people/Micah|Micah]], Now know I that Yahweh will do me good, seeing I have a Levite to my priest. ^13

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