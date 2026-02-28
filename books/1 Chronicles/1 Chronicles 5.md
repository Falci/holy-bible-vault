---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 5
verses: 26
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
## Chapter 5
The sons of [[people/Reuben|Reuben]] the firstborn of [[people/Jacob|Israel]] (for he was the firstborn; but, because he defiled his father's couch, his birthright was given to the sons of [[people/Joseph|Joseph]] the son of Israel; and the genealogy is not to be reckoned after the birthright. ^1

For [[people/Judah|Judah]] prevailed above his brothers, and of him came the prince; but the birthright was [[people/Joseph|Joseph]]'s:) ^2

the sons of [[people/Reuben|Reuben]] the firstborn of [[people/Jacob|Israel]]:  [[people/Hanoch_2|Hanoch]], and [[people/Pallu|Pallu]], [[people/Hezron|Hezron]], and [[people/Carmi|Carmi]]. ^3

The sons of [[people/Joel_3|Joel]]:  [[people/Shemaiah_4|Shemaiah]] his son, [[people/Gog|Gog]] his son, [[people/Shimei_6|Shimei]] his son, ^4

[[people/Micah_2|Micah]] his son, [[people/Reaiah_2|Reaiah]] his son, [[people/Baal|Baal]] his son, ^5

[[people/Beerah|Beerah]] his son, whom Tilgath Pilneser king of Assyria carried away captive:  he was prince of the Reubenites. ^6

His brothers by their families, when the genealogy of their generations was reckoned:  the chief, [[people/Jeiel|Jeiel]], and [[people/Zechariah_3|Zechariah]], ^7

and [[people/Bela_3|Bela]] the son of [[people/Azaz|Azaz]], the son of [[people/Shema_2|Shema]], the son of [[people/Joel_3|Joel]], who lived in Aroer, even to Nebo and Baal Meon: ^8

and eastward he lived even to the entrance of the wilderness from the river Euphrates, because their livestock were multiplied in the land of Gilead. ^9

In the days of [[people/Saul|Saul]], they made war with the Hagrites, who fell by their hand; and they lived in their tents throughout all the [land] east of Gilead. ^10

The sons of [[people/Gad|Gad]] lived over against them, in the land of Bashan to Salecah: ^11

[[people/Joel_4|Joel]] the chief, and [[people/Shapham|Shapham]] the second, and [[people/Janai|Janai]], and [[people/Shaphat_4|Shaphat]] in Bashan. ^12

Their brothers of their fathers' houses:  [[people/Michael_2|Michael]], and [[people/Meshullam_3|Meshullam]], and [[people/Sheba_5|Sheba]], and [[people/Jorai|Jorai]], and [[people/Jacan|Jacan]], and [[people/Zia|Zia]], and [[people/Eber_2|Eber]], seven. ^13

These were the sons of [[people/Abihail_3|Abihail]], the son of [[people/Huri|Huri]], the son of [[people/Jaroah|Jaroah]], the son of [[people/Gilead_3|Gilead]], the son of [[people/Michael_2|Michael]], the son of [[people/Jeshishai|Jeshishai]], the son of [[people/Jahdo|Jahdo]], the son of [[people/Buz_2|Buz]]; ^14

[[people/Ahi|Ahi]] the son of [[people/Abdiel|Abdiel]], the son of [[people/Guni_2|Guni]], chief of their fathers' houses. ^15

They lived in Gilead in Bashan, and in its towns, and in all the suburbs of Sharon, as far as their borders. ^16

All these were reckoned by genealogies in the days of [[people/Jotham_2|Jotham]] king of Judah, and in the days of [[people/Jeroboam|Jeroboam]] king of Israel. ^17

The sons of [[people/Reuben|Reuben]], and the Gadites, and the half-tribe of [[people/Manasseh|Manasseh]], of valiant men, men able to bear buckler and sword, and to shoot with bow, and skillful in war, were forty-four thousand seven hundred and sixty, that were able to go forth to war. ^18

They made war with the Hagrites, with Jetur, and Naphish, and Nodab. ^19

They were helped against them, and the Hagrites were delivered into their hand, and all who were with them; for they cried to [[people/YHVH|God]] in the battle, and he was entreated of them, because they put their trust in him. ^20

They took away their livestock; of their camels fifty thousand, and of sheep two hundred fifty thousand, and of donkeys two thousand, and of men one hundred thousand. ^21

For there fell many slain, because the war was of [[people/YHVH|God]]. They lived in their place until the captivity. ^22

The children of the half-tribe of [[people/Manasseh|Manasseh]] lived in the land: they increased from Bashan to Baal Hermon and Senir and Mount Hermon. ^23

These were the heads of their fathers' houses:  even [[people/Epher_3|Epher]], and [[people/Ishi_3|Ishi]], and [[people/Eliel|Eliel]], and [[people/Azriel|Azriel]], and [[people/Jeremiah_2|Jeremiah]], and [[people/Hodaviah_2|Hodaviah]], and [[people/Jahdiel|Jahdiel]], mighty men of valor, famous men, heads of their fathers' houses. ^24

They trespassed against the [[people/YHVH|God]] of their fathers, and played the prostitute after the gods of the peoples of the land, whom God destroyed before them. ^25

The [[people/YHVH|God of Israel]] stirred up the spirit of [[people/Pul|Pul]] king of Assyria, and the spirit of Tilgath Pilneser king of Assyria, and he carried them away, even the Reubenites, and the Gadites, and the half-tribe of Manasseh, and brought them to Halah, and Habor, and Hara, and to the river of Gozan, to this day. ^26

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