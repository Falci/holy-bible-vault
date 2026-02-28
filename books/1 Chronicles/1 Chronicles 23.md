---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 23
verses: 32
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
## Chapter 23
Now [[people/David|David]] was old and full of days; and he made [[people/Solomon|Solomon]] his son king over Israel. ^1

He gathered together all the princes of Israel, with the priests and the Levites. ^2

The Levites were numbered from thirty years old and upward: and their number by their polls, man by man, was thirty-eight thousand. ^3

Of these, twenty-four thousand were to oversee the work of the house of Yahweh; and six thousand were officers and judges; ^4

and four thousand were doorkeepers; and four thousand praised Yahweh with the instruments which I made, [said [[people/David|David]]], for giving praise. ^5

[[people/David|David]] divided them into divisions according to the sons of [[people/Levi|Levi]]:  [[people/Gershon|Gershon]], [[people/Kohath|Kohath]], and [[people/Merari|Merari]]. ^6

Of the Gershonites:  [[people/Libni|Ladan]] and [[people/Shimei|Shimei]]. ^7

The sons of [[people/Libni|Ladan]]:  [[people/Jehiel|Jehiel]] the chief, and [[people/Zetham|Zetham]], and [[people/Joel_6|Joel]], three. ^8

The sons of [[people/Shimei_9|Shimei]]:  [[people/Shelomoth|Shelomoth]], and [[people/Haziel|Haziel]], and [[people/Haran_3|Haran]], three. These were the heads of the fathers' [houses] of [[people/Libni|Ladan]]. ^9

The sons of [[people/Shimei|Shimei]]:  [[people/Jahath_4|Jahath]], [[people/Zina|Zina]], and [[people/Jeush_4|Jeush]], and [[people/Beriah_4|Beriah]]. These four were the sons of Shimei. ^10

[[people/Jahath_4|Jahath]] was the chief, and [[people/Zina|Zizah]] the second:  but [[people/Jeush_4|Jeush]] and [[people/Beriah_4|Beriah]] didn't have many sons; therefore they became a fathers' house in one reckoning. ^11

The sons of [[people/Kohath|Kohath]]:  [[people/Amram|Amram]], [[people/Izhar|Izhar]], [[people/Hebron|Hebron]], and [[people/Uzziel|Uzziel]], four. ^12

The sons of [[people/Amram|Amram]]:  [[people/Aaron|Aaron]] and [[people/Moses|Moses]]; and Aaron was separated, that he should sanctify the most holy things, he and his sons, forever, to burn incense before Yahweh, to minister to him, and to bless in his name, forever. ^13

But as for [[people/Moses|Moses]] the man of God, his sons were named among the tribe of [[people/Levi|Levi]]. ^14

The sons of [[people/Moses|Moses]]:  [[people/Gershom|Gershom]] and [[people/Eliezer_2|Eliezer]]. ^15

The sons of [[people/Gershom|Gershom]]:  [[people/Shebuel|Shebuel]] the chief. ^16

The sons of [[people/Eliezer_2|Eliezer]] were:  [[people/Rehabiah|Rehabiah]] the chief; and Eliezer had no other sons; but the sons of Rehabiah were very many. ^17

The sons of [[people/Izhar|Izhar]]:  [[people/Shelomith_3|Shelomith]] the chief. ^18

The sons of [[people/Hebron|Hebron]]:  [[people/Jeriah|Jeriah]] the chief, [[people/Amariah_3|Amariah]] the second, [[people/Jahaziel_2|Jahaziel]] the third, and [[people/Jekameam|Jekameam]] the fourth. ^19

The sons of [[people/Uzziel|Uzziel]]:  [[people/Micah_3|Micah]] the chief, and [[people/Isshiah_3|Isshiah]] the second. ^20

The sons of [[people/Merari|Merari]]:  [[people/Mahli|Mahli]] and [[people/Mushi|Mushi]].  The sons of Mahli: [[people/Eleazar_4|Eleazar]] and [[people/Kish_3|Kish]]. ^21

[[people/Eleazar_4|Eleazar]] died, and had no sons, but daughters only: and their brothers the sons of [[people/Kish_3|Kish]] took them [to wife]. ^22

The sons of [[people/Mushi|Mushi]]:  [[people/Mahli_3|Mahli]], and [[people/Eder_2|Eder]], and [[people/Jeremoth_3|Jeremoth]], three. ^23

These were the sons of [[people/Levi|Levi]] after their fathers' houses, even the heads of the fathers' houses of those who were counted individually, in the number of names by their polls, who did the work for the service of the house of Yahweh, from twenty years old and upward. ^24

For [[people/David|David]] said, Yahweh, the God of Israel, has given rest to his people; and he dwells in Jerusalem forever: ^25

and also the Levites shall no more have need to carry the tent and all the vessels of it for the service of it. ^26

For by the last words of [[people/David|David]] the sons of Levi were numbered, from twenty years old and upward. ^27

For their office was to wait on the sons of [[people/Aaron|Aaron]] for the service of the house of Yahweh, in the courts, and in the chambers, and in the purifying of all holy things, even the work of the service of the house of [[people/YHVH|God]]; ^28

for the show bread also, and for the fine flour for a meal offering, whether of unleavened wafers, or of that which is baked in the pan, or of that which is soaked, and for all manner of measure and size; ^29

and to stand every morning to thank and praise Yahweh, and likewise in the evening; ^30

and to offer all burnt offerings to Yahweh, on the Sabbaths, on the new moons, and on the set feasts, in number according to the ordinance concerning them, continually before Yahweh; ^31

and that they should keep the charge of the tent of meeting, and the charge of the holy place, and the charge of the sons of Aaron their brothers, for the service of the house of Yahweh. ^32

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