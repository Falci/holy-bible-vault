---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 11
verses: 23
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
## Chapter 11
When [[people/Rehoboam|Rehoboam]] was come to Jerusalem, he assembled the house of Judah and Benjamin, one hundred eighty thousand chosen men, who were warriors, to fight against Israel, to bring the kingdom again to Rehoboam. ^1

But the word of Yahweh came to [[people/Shemaiah|Shemaiah]] the [[people/Shemaiah|man of God]], saying, ^2

Speak to [[people/Rehoboam|Rehoboam]] the son of [[people/Solomon|Solomon]], king of Judah, and to all Israel in Judah and Benjamin, saying, ^3

Thus says Yahweh, You shall not go up, nor fight against your brothers:  return every man to his house; for this thing is of me.  So they listened to the words of Yahweh, and returned from going against [[people/Jeroboam|Jeroboam]]. ^4

[[people/Rehoboam|Rehoboam]] lived in Jerusalem, and built cities for defense in Judah. ^5

He built Bethlehem, and Etam, and Tekoa, ^6

Beth Zur, and Soco, and Adullam, ^7

and Gath, and Mareshah, and Ziph, ^8

and Adoraim, and Lachish, and Azekah, ^9

and Zorah, and Aijalon, and Hebron, which are in Judah and in Benjamin, fortified cities. ^10

He fortified the strongholds, and put captains in them, and stores of food, and oil and wine. ^11

In every city [he put] shields and spears, and made them exceeding strong.  Judah and Benjamin belonged to him. ^12

The priests and the Levites who were in all Israel resorted to him out of all their border. ^13

For the Levites left their suburbs and their possession, and came to Judah and Jerusalem:  for [[people/Jeroboam|Jeroboam]] and his sons cast them off, that they should not execute the priest's office to Yahweh; ^14

and he appointed him priests for the high places, and for the male goats, and for the calves which he had made. ^15

After them, out of all the tribes of Israel, such as set their hearts to seek Yahweh, the God of Israel, came to Jerusalem to sacrifice to Yahweh, the God of their fathers. ^16

So they strengthened the kingdom of Judah, and made [[people/Rehoboam|Rehoboam]] the son of [[people/Solomon|Solomon]] strong, three years; for they walked three years in the way of [[people/David|David]] and Solomon. ^17

[[people/Rehoboam|Rehoboam]] took him a wife, [[people/Mahalath_2|Mahalath]] the daughter of [[people/Jerimoth_4|Jerimoth]] the son of [[people/David|David]], [and of] [[people/Abihail_4|Abihail]] the daughter of [[people/Eliab_3|Eliab]] the son of [[people/Jesse|Jesse]]; ^18

and she bore him sons:  [[people/Jeush_5|Jeush]], and [[people/Shemariah_2|Shemariah]], and [[people/Zaham|Zaham]]. ^19

After her he took [[people/Maacah_3|Maacah]] the daughter of [[people/Abishalom|Absalom]]; and she bore him [[people/Abijam|Abijah]], and [[people/Attai_3|Attai]], and [[people/Ziza_2|Ziza]], and [[people/Shelomith_4|Shelomith]]. ^20

[[people/Rehoboam|Rehoboam]] loved [[people/Maacah_3|Maacah]] the daughter of [[people/Abishalom|Absalom]] above all his wives and his concubines:  (for he took eighteen wives, and sixty concubines, and became the father of twenty-eight sons and sixty daughters.) ^21

[[people/Rehoboam|Rehoboam]] appointed [[people/Abijam|Abijah]] the son of [[people/Maacah_3|Maacah]] to be chief, [even] the prince among his brothers; for [he was minded] to make him king. ^22

He dealt wisely, and dispersed of all his sons throughout all the lands of Judah and Benjamin, to every fortified city: and he gave them food in abundance.  He sought [for them] many wives. ^23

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