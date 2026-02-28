---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 18
verses: 17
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
## Chapter 18
After this it happened, that [[people/David|David]] struck the Philistines, and subdued them, and took Gath and its towns out of the hand of the Philistines. ^1

He struck Moab; and the Moabites became servants to [[people/David|David]], and brought tribute. ^2

[[people/David|David]] struck Hadarezer king of Zobah to Hamath, as he went to establish his dominion by the river Euphrates. ^3

[[people/David|David]] took from him one thousand chariots, and seven thousand horsemen, and twenty thousand footmen; and David hamstrung all the chariot horses, but reserved of them for one hundred chariots. ^4

When the Syrians of Damascus came to help Hadarezer king of Zobah, [[people/David|David]] struck of the Syrians twenty-two thousand men. ^5

Then [[people/David|David]] put [garrisons] in Syria of Damascus; and the Syrians became servants to David, and brought tribute. Yahweh gave victory to David wherever he went. ^6

[[people/David|David]] took the shields of gold that were on the servants of Hadarezer, and brought them to Jerusalem. ^7

From Tibhath and from Cun, cities of Hadarezer, [[people/David|David]] took very much brass, with which [[people/Solomon|Solomon]] made the bronze sea, and the pillars, and the vessels of brass. ^8

When [[people/Toi|Tou]] king of Hamath heard that [[people/David|David]] had struck all the army of Hadarezer king of Zobah, ^9

he sent [[people/Joram|Hadoram]] his son to king David, to Greet him, and to bless him, because he had fought against Hadarezer and struck him; (for Hadarezer had wars with [[people/Toi|Tou]];) and [he had with him] all manner of vessels of gold and silver and brass. ^10

These also did king David dedicate to Yahweh, with the silver and the gold that he carried away from all the nations; from Edom, and from Moab, and from the children of Ammon, and from the Philistines, and from Amalek. ^11

Moreover [[people/Abishai|Abishai]] the son of [[people/Zeruiah|Zeruiah]] struck of the Edomites in the Valley of Salt eighteen thousand. ^12

He put garrisons in Edom; and all the Edomites became servants to [[people/David|David]].  Yahweh gave victory to David wherever he went. ^13

[[people/David|David]] reigned over all Israel; and he executed justice and righteousness to all his people. ^14

[[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] was over the army; and [[people/Jehoshaphat|Jehoshaphat]] the son of [[people/Ahilud|Ahilud]] was recorder; ^15

and [[people/Zadok|Zadok]] the son of [[people/Ahitub_2|Ahitub]], and [[people/Ahimelech_3|Abimelech]] the son of [[people/Abiathar|Abiathar]], were priests; and [[people/Seraiah|Shavsha]] was scribe; ^16

and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] was over the Cherethites and the Pelethites; and the sons of [[people/David|David]] were chief about the king. ^17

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