---
type: chapter
book: Numbers 
book_id: 4 
chapter: 30
verses: 16
---
# Numbers 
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
## Chapter 30
[[people/Moses|Moses]] spoke to the heads of the tribes of the children of [[people/Jacob|Israel]], saying, This is the thing which Yahweh has commanded. ^1

When a man vows a vow to Yahweh, or swears an oath to bind his soul with a bond, he shall not break his word; he shall do according to all that proceeds out of his mouth. ^2

Also when a woman vows a vow to Yahweh, and binds herself by a bond, being in her father's house, in her youth, ^3

and her father hears her vow, and her bond with which she has bound her soul, and her father holds his peace at her; then all her vows shall stand, and every bond with which she has bound her soul shall stand. ^4

But if her father disallow her in the day that he hears, none of her vows, or of her bonds with which she has bound her soul, shall stand:  and Yahweh will forgive her, because her father disallowed her. ^5

If she be [married] to a husband, while her vows are on her, or the rash utterance of her lips, with which she has bound her soul, ^6

and her husband hear it, and hold his peace at her in the day that he hears it; then her vows shall stand, and her bonds with which she has bound her soul shall stand. ^7

But if her husband disallow her in the day that he hears it, then he shall make void her vow which is on her, and the rash utterance of her lips, with which she has bound her soul: and Yahweh will forgive her. ^8

But the vow of a widow, or of her who is divorced, [even] everything with which she has bound her soul, shall stand against her. ^9

If she vowed in her husband's house, or bound her soul by a bond with an oath, ^10

and her husband heard it, and held his peace at her, and didn't disallow her; then all her vows shall stand, and every bond with which she bound her soul shall stand. ^11

But if her husband made them null and void in the day that he heard them, then whatever proceeded out of her lips concerning her vows, or concerning the bond of her soul, shall not stand: her husband has made them void; and Yahweh will forgive her. ^12

Every vow, and every binding oath to afflict the soul, her husband may establish it, or her husband may make it void. ^13

But if her husband altogether hold his peace at her from day to day, then he establishes all her vows, or all her bonds, which are on her:  he has established them, because he held his peace at her in the day that he heard them. ^14

But if he shall make them null and void after that he has heard them, then he shall bear her iniquity. ^15

These are the statutes, which Yahweh commanded [[people/Moses|Moses]], between a man and his wife, between a father and his daughter, being in her youth, in her father's house. ^16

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