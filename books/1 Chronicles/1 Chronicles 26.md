---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 26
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
## Chapter 26
For the divisions of the doorkeepers:  of the Korahites, [[people/Shallum_7|Meshelemiah]] the son of [[people/Kore|Kore]], of the sons of Asaph. ^1

[[people/Shallum_7|Meshelemiah]] had sons:  [[people/Zechariah_5|Zechariah]] the firstborn, [[people/Jediael_3|Jediael]] the second, [[people/Zebadiah_4|Zebadiah]] the third, [[people/Jathniel|Jathniel]] the fourth, ^2

[[people/Elam_3|Elam]] the fifth, Jehohanan the sixth, [[people/Eliehoenai|Eliehoenai]] the seventh. ^3

Obed-Edom had sons:  [[people/Shemaiah_9|Shemaiah]] the firstborn, [[people/Jehozabad_2|Jehozabad]] the second, [[people/Joah_3|Joah]] the third, and [[people/Sacar|Sacar]] the fourth, and [[people/Nethanel_5|Nethanel]] the fifth, ^4

[[people/Ammiel_3|Ammiel]] the sixth, [[people/Issachar_2|Issachar]] the seventh, [[people/Peullethai|Peullethai]] the eighth; for [[people/YHVH|God]] blessed him. ^5

Also to [[people/Shemaiah_9|Shemaiah]] his son were sons born, who ruled over the house of their father; for they were mighty men of valor. ^6

The sons of [[people/Shemaiah_9|Shemaiah]]:  [[people/Othni|Othni]], and [[people/Rephael|Rephael]], and [[people/Obed_4|Obed]], [[people/Elzabad_2|Elzabad]], whose brothers were valiant men, [[people/Elihu_3|Elihu]], and [[people/Semachiah|Semachiah]]. ^7

All these were of the sons of Obed-Edom: they and their sons and their brothers, able men in strength for the service; sixty-two of Obed-Edom. ^8

[[people/Shallum_7|Meshelemiah]] had sons and brothers, valiant men, eighteen. ^9

Also [[people/Hosah|Hosah]], of the children of [[people/Merari|Merari]], had sons: [[people/Shimri_3|Shimri]] the chief, (for though he was not the firstborn, yet his father made him chief), ^10

[[people/Hilkiah_5|Hilkiah]] the second, [[people/Tebaliah|Tebaliah]] the third, [[people/Zechariah_7|Zechariah]] the fourth: all the sons and brothers of [[people/Hosah|Hosah]] were thirteen. ^11

Of these were the divisions of the doorkeepers, even of the chief men, having offices like their brothers, to minister in the house of Yahweh. ^12

They cast lots, the small as well as the great, according to their fathers' houses, for every gate. ^13

The lot eastward fell to [[people/Shallum_7|Shelemiah]].  Then for [[people/Zechariah_5|Zechariah]] his son, a wise counselor, they cast lots; and his lot came out northward. ^14

To Obed-Edom southward; and to his sons the storehouse. ^15

To [[people/Shuppim|Shuppim]] and [[people/Hosah|Hosah]] westward, by the gate of Shallecheth, at the causeway that goes up, watch against watch. ^16

Eastward were six Levites, northward four a day, southward four a day, and for the storehouse two and two. ^17

For Parbar westward, four at the causeway, and two at Parbar. ^18

These were the divisions of the doorkeepers; of the sons of the Korahites, and of the sons of [[people/Merari|Merari]]. ^19

Of the Levites, Ahijah was over the treasures of the house of [[people/YHVH|God]], and over the treasures of the dedicated things. ^20

The sons of [[people/Libni|Ladan]], the sons of the Gershonites belonging to Ladan, the heads of the fathers' [houses] belonging to Ladan the Gershonite:  Jehieli. ^21

The sons of Jehieli:  [[people/Zetham|Zetham]], and [[people/Joel_6|Joel]] his brother, over the treasures of the house of Yahweh. ^22

Of the Amramites, of the Izharites, of the Hebronites, of the Uzzielites: ^23

and [[people/Shebuel|Shebuel]] the son of [[people/Gershom|Gershom]], the son of [[people/Moses|Moses]], was ruler over the treasures. ^24

His brothers:  of [[people/Eliezer_2|Eliezer]] [came] [[people/Rehabiah|Rehabiah]] his son, and [[people/Isshiah_4|Jeshaiah]] his son, and [[people/Joram_2|Joram]] his son, and [[people/Zichri_6|Zichri]] his son, and [[people/Shelomoth_2|Shelomoth]] his son. ^25

This [[people/Shelomoth_2|Shelomoth]] and his brothers were over all the treasures of the dedicated things, which David the king, and the heads of the fathers' [houses], the captains over thousands and hundreds, and the captains of the army, had dedicated. ^26

Out of the spoil won in battles did they dedicate to repair the house of Yahweh. ^27

All that [[people/Samuel_2|Samuel]] the seer, and [[people/Saul|Saul]] the son of [[people/Kish|Kish]], and [[people/Abner|Abner]] the son of [[people/Ner|Ner]], and [[people/Joab|Joab]] the son of [[people/Zeruiah|Zeruiah]], had dedicated, whoever had dedicated anything, it was under the hand of [[people/Shelomoth_2|Shelomoth]], and of his brothers. ^28

Of the Izharites, [[people/Chenaniah|Chenaniah]] and his sons were for the outward business over Israel, for officers and judges. ^29

Of the Hebronites, Hashabiah and his brothers, men of valor, one thousand seven hundred, had the oversight of Israel beyond the Jordan westward, for all the business of Yahweh, and for the service of the king. ^30

Of the Hebronites was [[people/Jeriah|Jerijah]] the chief, even of the Hebronites, according to their generations by fathers' [houses]. In the fortieth year of the reign of [[people/David|David]] they were sought for, and there were found among them mighty men of valor at Jazer of Gilead. ^31

His brothers, men of valor, were two thousand seven hundred, heads of fathers' [houses], whom king David made overseers over the Reubenites, and the Gadites, and the half-tribe of the Manassites, for every matter pertaining to [[people/YHVH|God]], and for the affairs of the king. ^32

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