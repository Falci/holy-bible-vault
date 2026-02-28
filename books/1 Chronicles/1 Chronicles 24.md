---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 24
verses: 31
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
## Chapter 24
These were the divisions of the sons of [[people/Aaron|Aaron]].  The sons of Aaron:  [[people/Nadab|Nadab]] and [[people/Abihu|Abihu]], [[people/Eleazar|Eleazar]] and [[people/Ithamar|Ithamar]]. ^1

But [[people/Nadab|Nadab]] and [[people/Abihu|Abihu]] died before their father, and had no children: therefore [[people/Eleazar|Eleazar]] and [[people/Ithamar|Ithamar]] executed the priest's office. ^2

[[people/David|David]] with [[people/Zadok|Zadok]] of the sons of [[people/Eleazar|Eleazar]], and [[people/Ahimelech_3|Ahimelech]] of the sons of [[people/Ithamar|Ithamar]], divided them according to their ordering in their service. ^3

There were more chief men found of the sons of [[people/Eleazar|Eleazar]] than of the sons of [[people/Ithamar|Ithamar]]; and [thus] were they divided: of the sons of Eleazar there were sixteen, heads of fathers' houses; and of the sons of Ithamar, according to their fathers' houses, eight. ^4

Thus were they divided impartially by drawing lots; for there were princes of the sanctuary, and princes of [[people/YHVH|God]], both of the sons of [[people/Eleazar|Eleazar]], and of the sons of [[people/Ithamar|Ithamar]]. ^5

[[people/Shemaiah_8|Shemaiah]] the son of [[people/Nethanel_4|Nethanel]] the scribe, who was of the Levites, wrote them in the presence of the king, and the princes, and [[people/Zadok|Zadok]] the priest, and [[people/Ahimelech_3|Ahimelech]] the son of [[people/Abiathar|Abiathar]], and the heads of the fathers' [houses] of the priests and of the Levites; one fathers' house being taken for [[people/Eleazar|Eleazar]], and one taken for [[people/Ithamar|Ithamar]]. ^6

Now the first lot came forth to [[people/Jehoiarib_2|Jehoiarib]], the second to [[people/Jedaiah_3|Jedaiah]], ^7

the third to [[people/Harim|Harim]], the fourth to [[people/Seorim|Seorim]], ^8

the fifth to [[people/Malchijah_3|Malchijah]], the sixth to [[people/Mijamin|Mijamin]], ^9

the seventh to [[people/Hakkoz|Hakkoz]], the eighth to [[people/Abijah_5|Abijah]], ^10

the ninth to [[people/Jeshua|Jeshua]], the tenth to [[people/Shecaniah_2|Shecaniah]], ^11

the eleventh to [[people/Eliashib_2|Eliashib]], the twelfth to [[people/Jakim_2|Jakim]], ^12

the thirteenth to [[people/Huppah|Huppah]], the fourteenth to [[people/Jeshebeab|Jeshebeab]], ^13

the fifteenth to [[people/Bilgah|Bilgah]], the sixteenth to [[people/Immer_2|Immer]], ^14

the seventeenth to [[people/Hezir|Hezir]], the eighteenth to [[people/Happizzez|Happizzez]], ^15

the nineteenth to [[people/Pethahiah|Pethahiah]], the twentieth to [[people/Jehezkel|Jehezkel]], ^16

the twenty-first to [[people/Jachin_3|Jachin]], the twenty-second to [[people/Gamul|Gamul]], ^17

the twenty-third to [[people/Delaiah_2|Delaiah]], the twenty-fourth to [[people/Maaziah|Maaziah]]. ^18

This was the ordering of them in their service, to come into the house of Yahweh according to the ordinance [given] to them by [[people/Aaron|Aaron]] their father, as Yahweh, the God of Israel, had commanded him. ^19

Of the rest of the sons of [[people/Levi|Levi]]:  of the sons of [[people/Amram|Amram]], [[people/Shebuel|Shubael]]; of the sons of Shubael, [[people/Jehdeiah|Jehdeiah]]. ^20

Of [[people/Rehabiah|Rehabiah]]:  of the sons of Rehabiah, [[people/Isshiah_4|Isshiah]] the chief. ^21

Of the Izharites, [[people/Shelomith_3|Shelomoth]]; of the sons of Shelomoth, [[people/Jahath_5|Jahath]]. ^22

The sons [of Hebron]: [[people/Jeriah|Jeriah]] [the chief], [[people/Amariah_3|Amariah]] the second, [[people/Jahaziel_2|Jahaziel]] the third, [[people/Jekameam|Jekameam]] the fourth. ^23

The sons of [[people/Uzziel|Uzziel]], [[people/Micah_3|Micah]]; of the sons of Micah, [[people/Shamir|Shamir]]. ^24

The brother of [[people/Micah_3|Micah]], [[people/Isshiah_3|Isshiah]]; of the sons of Isshiah, [[people/Zechariah_6|Zechariah]]. ^25

The sons of [[people/Merari|Merari]]:  [[people/Mahli|Mahli]] and [[people/Mushi|Mushi]]; the sons of [[people/Jaaziah|Jaaziah]]:  [[people/Beno|Beno]]. ^26

The sons of [[people/Merari|Merari]]:  of [[people/Jaaziah|Jaaziah]], [[people/Beno|Beno]], and [[people/Shoham|Shoham]], and [[people/Zaccur_3|Zaccur]], and [[people/Ibri|Ibri]]. ^27

Of [[people/Mahli|Mahli]]:  [[people/Eleazar_5|Eleazar]], who had no sons. ^28

Of [[people/Kish_3|Kish]]; the sons of Kish:  [[people/Jerahmeel_2|Jerahmeel]]. ^29

The sons of [[people/Mushi|Mushi]]:  [[people/Mahli_3|Mahli]], and [[people/Eder_2|Eder]], and [[people/Jeremoth_3|Jerimoth]]. These were the sons of the Levites after their fathers' houses. ^30

These likewise cast lots even as their brothers the sons of [[people/Aaron|Aaron]] in the presence of [[people/David|David]] the king, and [[people/Zadok|Zadok]], and [[people/Ahimelech_3|Ahimelech]], and the heads of the fathers' [houses] of the priests and of the Levites; the fathers' [houses] of the chief even as those of his younger brother. ^31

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