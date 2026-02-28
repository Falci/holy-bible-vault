---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 8
verses: 18
---
# 2 Samuel 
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
## Chapter 8
After this it happened that [[people/David|David]] struck the Philistines, and subdued them:  and David took the bridle of the mother city out of the hand of the Philistines. ^1

He struck Moab, and measured them with the line, making them to lie down on the ground; and he measured two lines to put to death, and one full line to keep alive. The Moabites became servants to [[people/David|David]], and brought tribute. ^2

[[people/David|David]] struck also [[people/Hadadezer|Hadadezer]] the son of [[people/Rehob|Rehob]], king of Zobah, as he went to recover his dominion at the River. ^3

[[people/David|David]] took from him one thousand seven hundred horsemen, and twenty thousand footmen:  and David hamstrung all the chariot horses, but reserved of them for one hundred chariots. ^4

When the Syrians of Damascus came to help [[people/Hadadezer|Hadadezer]] king of Zobah, [[people/David|David]] struck of the Syrians two and twenty thousand men. ^5

Then [[people/David|David]] put garrisons in Syria of Damascus; and the Syrians became servants to David, and brought tribute. Yahweh gave victory to David wherever he went. ^6

[[people/David|David]] took the shields of gold that were on the servants of [[people/Hadadezer|Hadadezer]], and brought them to Jerusalem. ^7

From Betah and from Berothai, cities of Hadadezer, king David took exceeding much brass. ^8

When [[people/Toi|Toi]] king of Hamath heard that [[people/David|David]] had struck all the army of [[people/Hadadezer|Hadadezer]], ^9

then [[people/Toi|Toi]] sent [[people/Joram|Joram]] his son to king David, to Greet him, and to bless him, because he had fought against [[people/Hadadezer|Hadadezer]] and struck him:  for Hadadezer had wars with Toi. [Joram] brought with him vessels of silver, and vessels of gold, and vessels of brass: ^10

These also did king David dedicate to Yahweh, with the silver and gold that he dedicated of all the nations which he subdued; ^11

of Syria, and of Moab, and of the children of [[people/Ben-ammi|Ammon]], and of the Philistines, and of [[people/Amalek|Amalek]], and of the spoil of [[people/Hadadezer|Hadadezer]], son of [[people/Rehob|Rehob]], king of Zobah. ^12

[[people/David|David]] got him a name when he returned from smiting the Syrians in the Valley of Salt, even eighteen thousand men. ^13

He put garrisons in Edom; throughout all Edom put he garrisons, and all the Edomites became servants to [[people/David|David]]. Yahweh gave victory to David wherever he went. ^14

[[people/David|David]] reigned over all Israel; and David executed justice and righteousness to all his people. ^15

[[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] was over the army; and [[people/Jehoshaphat|Jehoshaphat]] the son of [[people/Ahilud|Ahilud]] was recorder; ^16

and [[people/Zadok|Zadok]] the son of [[people/Ahitub_2|Ahitub]], and [[people/Ahimelech_3|Ahimelech]] the son of [[people/Abiathar|Abiathar]], were priests; and [[people/Seraiah|Seraiah]] was scribe; ^17

and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] [was over] the Cherethites and the Pelethites; and [[people/David|David]]'s sons were chief ministers. ^18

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