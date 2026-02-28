---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 25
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
## Chapter 25
Moreover, [[people/David|David]] and the captains of the army set apart for the service certain of the sons of [[people/Asaph_2|Asaph]], and of [[people/Heman_2|Heman]], and of [[people/Jeduthun|Jeduthun]], who should prophesy with harps, with stringed instruments, and with cymbals:  and the number of those who did the work according to their service was: ^1

of the sons of [[people/Asaph_2|Asaph]]:  [[people/Zaccur_4|Zaccur]], and [[people/Joseph_3|Joseph]], and [[people/Nethaniah_2|Nethaniah]], and [[people/Asharelah|Asharelah]], the sons of Asaph, under the hand of Asaph, who prophesied after the order of the king. ^2

Of [[people/Jeduthun|Jeduthun]]; the sons of Jeduthun:  [[people/Gedaliah_2|Gedaliah]], and [[people/Zeri|Zeri]], and [[people/Jeshaiah_2|Jeshaiah]], [[people/Hashabiah_2|Hashabiah]], and [[people/Mattithiah_3|Mattithiah]], six, under the hands of their father Jeduthun with the harp, who prophesied in giving thanks and praising Yahweh. ^3

Of [[people/Heman_2|Heman]]; the sons of Heman:  [[people/Bukkiah|Bukkiah]], [[people/Mattaniah_3|Mattaniah]], [[people/Uzziel_4|Uzziel]], [[people/Shebuel_2|Shebuel]], and [[people/Jerimoth_3|Jerimoth]], [[people/Hananiah_3|Hananiah]], [[people/Hanani_2|Hanani]], [[people/Eliathah|Eliathah]], [[people/Giddalti|Giddalti]], and Romamti-Ezer, [[people/Joshbekashah|Joshbekashah]], [[people/Mallothi|Mallothi]], [[people/Hothir|Hothir]], [[people/Mahazioth|Mahazioth]]. ^4

All these were the sons of [[people/Heman_2|Heman]] the king's seer in the words of [[people/YHVH|God]], to lift up the horn.  God gave to Heman fourteen sons and three daughters. ^5

All these were under the hands of their father for song in the house of Yahweh, with cymbals, stringed instruments, and harps, for the service of the house of [[people/YHVH|God]]; [[people/Asaph_2|Asaph]], [[people/Jeduthun|Jeduthun]], and [[people/Heman_2|Heman]] being under the order of the king. ^6

The number of them, with their brothers who were instructed in singing to Yahweh, even all who were skillful, was two hundred eighty-eight. ^7

They cast lots for their offices, all alike, as well the small as the great, the teacher as the scholar. ^8

Now the first lot came forth for [[people/Asaph_2|Asaph]] to [[people/Joseph_3|Joseph]]: the second to [[people/Gedaliah_2|Gedaliah]]; he and his brothers and sons were twelve: ^9

the third to [[people/Zaccur_4|Zaccur]], his sons and his brothers, twelve: ^10

the fourth to [[people/Zeri|Izri]], his sons and his brothers, twelve: ^11

the fifth to [[people/Nethaniah_2|Nethaniah]], his sons and his brothers, twelve: ^12

the sixth to [[people/Bukkiah|Bukkiah]], his sons and his brothers, twelve: ^13

the seventh to [[people/Asharelah|Jesharelah]], his sons and his brothers, twelve: ^14

the eighth to [[people/Jeshaiah_2|Jeshaiah]], his sons and his brothers, twelve: ^15

the ninth to [[people/Mattaniah_3|Mattaniah]], his sons and his brothers, twelve: ^16

the tenth to [[people/Shimei_10|Shimei]], his sons and his brothers, twelve: ^17

the eleventh to [[people/Azarel|Azarel]], his sons and his brothers, twelve: ^18

the twelfth to [[people/Hashabiah_2|Hashabiah]], his sons and his brothers, twelve: ^19

for the thirteenth, [[people/Shebuel|Shubael]], his sons and his brothers, twelve: ^20

for the fourteenth, [[people/Mattithiah_3|Mattithiah]], his sons and his brothers, twelve: ^21

for the fifteenth to [[people/Jeremoth_3|Jeremoth]], his sons and his brothers, twelve: ^22

for the sixteenth to [[people/Hananiah_3|Hananiah]], his sons and his brothers, twelve: ^23

for the seventeenth to [[people/Joshbekashah|Joshbekashah]], his sons and his brothers, twelve: ^24

for the eighteenth to [[people/Hanani_2|Hanani]], his sons and his brothers, twelve: ^25

for the nineteenth to [[people/Mallothi|Mallothi]], his sons and his brothers, twelve: ^26

for the twentieth to [[people/Eliathah|Eliathah]], his sons and his brothers, twelve: ^27

for the one and twentieth to [[people/Hothir|Hothir]], his sons and his brothers, twelve: ^28

for the two and twentieth to [[people/Giddalti|Giddalti]], his sons and his brothers, twelve: ^29

for the three and twentieth to [[people/Mahazioth|Mahazioth]], his sons and his brothers, twelve: ^30

for the four and twentieth to Romamtiezer, his sons and his brothers, twelve. ^31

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