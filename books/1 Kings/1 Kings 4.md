---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 4
verses: 34
---
# 1 Kings 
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
## Chapter 4
[[people/Solomon|King Solomon]] was king over all Israel. ^1

These were the princes whom he had:  [[people/Azariah|Azariah]] the son of [[people/Zadok|Zadok]], the priest; ^2

[[people/Elihoreph|Elihoreph]] and [[people/Ahijah_2|Ahijah]], the sons of [[people/Shisha|Shisha]], scribes; [[people/Jehoshaphat|Jehoshaphat]] the son of [[people/Ahilud|Ahilud]], the recorder; ^3

and [[people/Benaiah|Benaiah]] the son of [[people/Jehoiada|Jehoiada]] was over the army; and [[people/Zadok|Zadok]] and [[people/Abiathar|Abiathar]] were priests; ^4

and [[people/Azariah_2|Azariah]] the son of [[people/Nathan_4|Nathan]] was over the officers; and [[people/Zabud|Zabud]] the son of [[people/Nathan_5|Nathan]] was chief minister, [and] the king's friend; ^5

and [[people/Ahishar|Ahishar]] was over the household; and [[people/Adoniram|Adoniram]] the son of [[people/Abda|Abda]] was over the men subject to forced labor. ^6

[[people/Solomon|Solomon]] had twelve officers over all Israel, who provided food for the king and his household:  each man had to make provision for a month in the year. ^7

These are their names:  Ben Hur, in the hill country of Ephraim; ^8

Ben Deker, in Makaz, and in Shaalbim, and Beth Shemesh, and Elon Beth Hanan; ^9

Ben Hesed, in Arubboth (to him [pertained] Socoh, and all the land of Hepher); ^10

Ben Abinadab, in all the height of Dor (he had [[people/Taphath|Taphath]] the daughter of [[people/Solomon|Solomon]] as wife); ^11

[[people/Baana|Baana]] the son of [[people/Ahilud_2|Ahilud]], in Taanach and Megiddo, and all Beth Shean which is beside Zarethan, beneath Jezreel, from Beth Shean to Abel Meholah, as far as beyond Jokmeam; ^12

Ben Geber, in Ramoth Gilead (to him [pertained] the towns of [[people/Jair|Jair]] the son of [[people/Manasseh|Manasseh]], which are in Gilead; [even] to him [pertained] the region of Argob, which is in Bashan, sixty great cities with walls and bronze bars); ^13

[[people/Ahinadab|Ahinadab]] the son of [[people/Iddo|Iddo]], in Mahanaim; ^14

[[people/Ahimaaz_3|Ahimaaz]], in Naphtali (he also took [[people/Basemath_2|Basemath]] the daughter of [[people/Solomon|Solomon]] as wife); ^15

[[people/Baana_2|Baana]] the son of [[people/Hushai_2|Hushai]], in Asher and Bealoth; ^16

[[people/Jehoshaphat_2|Jehoshaphat]] the son of [[people/Paruah|Paruah]], in Issachar; ^17

[[people/Shimei_3|Shimei]] the son of [[people/Ela|Ela]], in Benjamin; ^18

[[people/Geber|Geber]] the son of [[people/Uri_2|Uri]], in the land of Gilead, the country of [[people/Sihon|Sihon]] king of the Amorites and of [[people/Og|Og]] king of Bashan; and [he was] the only officer who was in the land. ^19

Judah and Israel were many as the sand which is by the sea in multitude, eating and drinking and making merry. ^20

[[people/Solomon|Solomon]] ruled over all the kingdoms from the River to the land of the Philistines, and to the border of Egypt: they brought tribute, and served Solomon all the days of his life. ^21

[[people/Solomon|Solomon]]'s provision for one day was thirty measures of fine flour, and sixty measures of meal, ^22

ten fat oxen, and twenty oxen out of the pastures, and one hundred sheep, besides harts, and gazelles, and roebucks, and fattened fowl. ^23

For he had dominion over all [the region] on this side the River, from Tiphsah even to Gaza, over all the kings on this side the River:  and he had peace on all sides round about him. ^24

Judah and Israel lived safely, every man under his vine and under his fig tree, from Dan even to Beersheba, all the days of [[people/Solomon|Solomon]]. ^25

[[people/Solomon|Solomon]] had forty thousand stalls of horses for his chariots, and twelve thousand horsemen. ^26

Those officers provided food for king Solomon, and for all who came to king Solomon's table, every man in his month; they let nothing be lacking. ^27

Barley also and straw for the horses and swift steeds brought they to the place where [the officers] were, every man according to his charge. ^28

[[people/YHVH|God]] gave Solomon wisdom and understanding exceeding much, and very great understanding, even as the sand that is on the seashore. ^29

[[people/Solomon|Solomon]]'s wisdom excelled the wisdom of all the children of the east, and all the wisdom of Egypt. ^30

For he was wiser than all men; than [[people/Ethan|Ethan]] the Ezrahite, and [[people/Heman|Heman]], and [[people/Calcol|Calcol]], and [[people/Darda|Darda]], the sons of [[people/Zerah_3|Mahol]]: and his fame was in all the nations round about. ^31

He spoke three thousand proverbs; and his songs were one thousand five. ^32

He spoke of trees, from the cedar that is in Lebanon even to the hyssop that springs out of the wall; he spoke also of animals, and of birds, and of creeping things, and of fish. ^33

There came of all peoples to hear the wisdom of [[people/Solomon|Solomon]], from all kings of the earth, who had heard of his wisdom. ^34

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