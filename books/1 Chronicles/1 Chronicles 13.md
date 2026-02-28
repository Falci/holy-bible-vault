---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 13
verses: 14
---
# 1 Chronicles 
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
## Chapter 13
[[people/David|David]] consulted with the captains of thousands and of hundreds, even with every leader. ^1

[[people/David|David]] said to all the assembly of Israel, If it seem good to you, and if it be of Yahweh our God, let us send abroad everywhere to our brothers who are left in all the land of Israel, with whom the priests and Levites are in their cities that have suburbs, that they may gather themselves to us; ^2

and let us bring again the ark of our [[people/YHVH|God]] to us: for we didn't seek it in the days of [[people/Saul|Saul]]. ^3

All the assembly said that they would do so; for the thing was right in the eyes of all the people. ^4

So [[people/David|David]] assembled all Israel together, from the Shihor [the brook] of Egypt even to the entrance of Hamath, to bring the ark of [[people/YHVH|God]] from Kiriath Jearim. ^5

[[people/David|David]] went up, and all Israel, to Baalah, [that is], to Kiriath Jearim, which belonged to Judah, to bring up from there the ark of [[people/YHVH|God]] Yahweh that sits [above] the cherubim, that is called by the Name. ^6

They carried the ark of [[people/YHVH|God]] on a new cart, [and brought it] out of the house of [[people/Abinadab|Abinadab]]:  and [[people/Uzzah|Uzza]] and [[people/Ahio|Ahio]] drove the cart. ^7

[[people/David|David]] and all Israel played before [[people/YHVH|God]] with all their might, even with songs, and with harps, and with stringed instruments, and with tambourines, and with cymbals, and with trumpets. ^8

When they came to the threshing floor of Chidon, [[people/Uzzah|Uzza]] put forth his hand to hold the ark; for the oxen stumbled. ^9

The anger of Yahweh was kindled against [[people/Uzzah|Uzza]], and he struck him, because he put forth his hand to the ark; and there he died before [[people/YHVH|God]]. ^10

[[people/David|David]] was displeased, because Yahweh had broken forth on [[people/Uzzah|Uzza]]; and he called that place Perez Uzza, to this day. ^11

[[people/David|David]] was afraid of [[people/YHVH|God]] that day, saying, How shall I bring the ark of God home to me? ^12

So [[people/David|David]] didn't move the ark to him into the city of David, but carried it aside into the house of Obed-Edom the Gittite. ^13

The ark of [[people/YHVH|God]] remained with the family of Obed-Edom in his house three months:  and Yahweh blessed the house of Obed-Edom, and all that he had. ^14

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