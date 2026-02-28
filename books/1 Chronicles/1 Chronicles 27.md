---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 27
verses: 34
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
## Chapter 27
Now the children of [[people/Jacob|Israel]] after their number, the heads of fathers' [houses] and the captains of thousands and of hundreds, and their officers who served the king, in any matter of the divisions which came in and went out month by month throughout all the months of the year--of every division were twenty-four thousand. ^1

Over the first division for the first month was [[people/Josheb-basshebeth|Jashobeam]] the son of [[people/Zabdiel|Zabdiel]]:  and in his division were twenty-four thousand. ^2

[He was] of the children of [[people/Perez|Perez]], the chief of all the captains of the army for the first month. ^3

Over the division of the second month was [[people/Dodai|Dodai]] the Ahohite, and his division; and [[people/Mikloth_2|Mikloth]] the ruler:  and in his division were twenty-four thousand. ^4

The third captain of the army for the third month was [[people/Benaiah|Benaiah]], the son of Jehoiada the priest, chief:  and in his division were twenty-four thousand. ^5

This is that Benaiah, who was the mighty man of the thirty, and over the thirty:  and [of] his division was Ammizabad his son. ^6

The fourth [captain] for the fourth month was [[people/Asahel|Asahel]] the brother of [[people/Joab|Joab]], and [[people/Zebadiah_5|Zebadiah]] his son after him: and in his division were twenty-four thousand. ^7

The fifth captain for this fifth month was [[people/Shamhuth|Shamhuth]] the Izrahite: and in his division were twenty-four thousand. ^8

The sixth [captain] for the sixth month was [[people/Ira_2|Ira]] the son of [[people/Ikkesh|Ikkesh]] the Tekoite:  and in his division were twenty-four thousand. ^9

The seventh [captain] for the seventh month was [[people/Helez|Helez]] the Pelonite, of the children of [[people/Ephraim|Ephraim]]:  and in his division were twenty-four thousand. ^10

The eighth [captain] for the eighth month was [[people/Sibbecai|Sibbecai]] the Hushathite, of the Zerahites:  and in his division were twenty-four thousand. ^11

The ninth [captain] for the ninth month was [[people/Abiezer|Abiezer]] the Anathothite, of the Benjamites:  and in his division were twenty-four thousand. ^12

The tenth [captain] for the tenth month was [[people/Maharai|Maharai]] the Netophathite, of the Zerahites:  and in his division were Twenty-four thousand. ^13

The eleventh [captain] for the eleventh month was [[people/Benaiah_2|Benaiah]] the Pirathonite, of the children of [[people/Ephraim|Ephraim]]: and in his division were twenty-four thousand. ^14

The twelfth [captain] for the twelfth month was [[people/Heldai|Heldai]] the Netophathite, of [[people/Othniel|Othniel]]:  and in his division were twenty-four thousand. ^15

Furthermore over the tribes of [[people/Jacob|Israel]]: of the Reubenites was [[people/Eliezer_5|Eliezer]] the son of [[people/Zichri_7|Zichri]] the ruler: of the Simeonites, [[people/Shephatiah_4|Shephatiah]] the son of [[people/Maacah_8|Maacah]]: ^16

of Levi, [[people/Hashabiah_3|Hashabiah]] the son of [[people/Kemuel_3|Kemuel]]:  of Aaron, [[people/Zadok|Zadok]]: ^17

of Judah, [[people/Elihu_4|Elihu]], one of the brothers of [[people/David|David]]: of Issachar, [[people/Omri_4|Omri]] the son of [[people/Michael_4|Michael]]: ^18

of Zebulun, [[people/Ishmaiah|Ishmaiah]] the son of [[people/Obadiah_7|Obadiah]]:  of Naphtali, [[people/Jeremoth_4|Jeremoth]] the son of [[people/Azriel_2|Azriel]]: ^19

of the children of [[people/Ephraim|Ephraim]], [[people/Hoshea_2|Hoshea]] the son of [[people/Azaziah_2|Azaziah]]: of the half-tribe of [[people/Manasseh|Manasseh]], [[people/Joel_7|Joel]] the son of [[people/Pedaiah_3|Pedaiah]]: ^20

of the half-tribe of [[people/Manasseh|Manasseh]] in Gilead, [[people/Iddo_3|Iddo]] the son of [[people/Zechariah_8|Zechariah]]: of Benjamin, [[people/Jaasiel_2|Jaasiel]] the son of [[people/Abner|Abner]]: ^21

of Dan, [[people/Azarel_2|Azarel]] the son of [[people/Jeroham_5|Jeroham]].  These were the captains of the tribes of [[people/Jacob|Israel]]. ^22

But [[people/David|David]] didn't take the number of them from twenty years old and under, because Yahweh had said he would increase Israel like the stars of the sky. ^23

[[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]] began to number, but didn't finish; and there came wrath for this on Israel; neither was the number put into the account in the chronicles of king David. ^24

Over the king's treasures was [[people/Azmaveth_3|Azmaveth]] the son of [[people/Adiel_2|Adiel]]: and over the treasures in the fields, in the cities, and in the villages, and in the towers, was [[people/Jonathan_7|Jonathan]] the son of [[people/Uzziah|Uzziah]]: ^25

Over those who did the work of the field for tillage of the ground was [[people/Ezri|Ezri]] the son of [[people/Chelub|Chelub]]: ^26

and over the vineyards was [[people/Shimei_11|Shimei]] the Ramathite: and over the increase of the vineyards for the winecellars was [[people/Zabdi_3|Zabdi]] the Shiphmite: ^27

and over the olive trees and the sycamore trees that were in the lowland was Baal Hanan the Gederite:  and over the cellars of oil was [[people/Joash_8|Joash]]: ^28

and over the herds that fed in Sharon was [[people/Shitrai|Shitrai]] the Sharonite: and over the herds that were in the valleys was [[people/Shaphat_5|Shaphat]] the son of [[people/Adlai|Adlai]]: ^29

and over the camels was [[people/Obil|Obil]] the Ishmaelite: and over the donkeys was [[people/Jehdeiah_2|Jehdeiah]] the Meronothite: and over the flocks was Jaziz the Hagrite. ^30

All these were the rulers of the substance which was king David's. ^31

Also [[people/Jonathan_4|Jonathan]], [[people/David|David]]'s uncle, was a counselor, a man of understanding, and a scribe:  and [[people/Jehiel_2|Jehiel]] the son of [[people/Hachmoni|Hachmoni]] was with the king's sons: ^32

[[people/Ahithophel|Ahithophel]] was the king's counselor:  and [[people/Hushai|Hushai]] the Archite was the king's friend: ^33

and after [[people/Ahithophel|Ahithophel]] was [[people/Jehoiada|Jehoiada]] the son of [[people/Benaiah|Benaiah]], and [[people/Abiathar|Abiathar]]: and the captain of the king's army was [[people/Joab|Joab]]. ^34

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