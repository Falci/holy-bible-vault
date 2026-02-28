---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 2
verses: 55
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
## Chapter 2
These are the sons of [[people/Jacob|Israel]]:  [[people/Reuben|Reuben]], [[people/Simeon|Simeon]], [[people/Levi|Levi]], and [[people/Judah|Judah]], [[people/Issachar|Issachar]], and [[people/Zebulun|Zebulun]], ^1

[[people/Dan|Dan]], [[people/Joseph|Joseph]], and [[people/Benjamin|Benjamin]], [[people/Naphtali|Naphtali]], [[people/Gad|Gad]], and [[people/Asher|Asher]]. ^2

The sons of [[people/Judah|Judah]]:  [[people/Er|Er]], and [[people/Onan|Onan]], and [[people/Shelah_2|Shelah]]; which three were born to him of Shua's daughter the Canaanitess. Er, Judah's firstborn, was wicked in the sight of Yahweh; and he killed him. ^3

[[people/Tamar|Tamar]] his daughter-in-law bore him [[people/Perez|Perez]] and [[people/Zerah_3|Zerah]]. All the sons of [[people/Judah|Judah]] were five. ^4

The sons of [[people/Perez|Perez]]:  [[people/Hezron_2|Hezron]], and [[people/Hamul|Hamul]]. ^5

The sons of [[people/Zerah_3|Zerah]]:  [[people/Zabdi|Zimri]], and [[people/Ethan|Ethan]], and [[people/Heman|Heman]], and [[people/Calcol|Calcol]], and [[people/Darda|Dara]]; five of them in all. ^6

The sons of [[people/Carmi_2|Carmi]]:  [[people/Achan|Achar]], the troubler of Israel, who committed a trespass in the devoted thing. ^7

The sons of [[people/Ethan|Ethan]]:  [[people/Azariah_4|Azariah]]. ^8

The sons also of [[people/Hezron_2|Hezron]], who were born to him: [[people/Jerahmeel|Jerahmeel]], and [[people/Ram|Ram]], and [[people/Chelubai|Chelubai]]. ^9

[[people/Ram|Ram]] became the father of [[people/Amminadab|Amminadab]], and Amminadab became the father of [[people/Nahshon|Nahshon]], prince of the children of [[people/Judah|Judah]]; ^10

and [[people/Nahshon|Nahshon]] became the father of [[people/Salmon|Salma]], and Salma became the father of [[people/Boaz|Boaz]], ^11

and [[people/Boaz|Boaz]] became the father of [[people/Obed|Obed]], and Obed became the father of [[people/Jesse|Jesse]]; ^12

and [[people/Jesse|Jesse]] became the father of his firstborn [[people/Eliab_3|Eliab]], and [[people/Abinadab_2|Abinadab]] the second, and [[people/Shammah_2|Shimea]] the third, ^13

[[people/Nethanel_2|Nethanel]] the fourth, [[people/Raddai|Raddai]] the fifth, ^14

[[people/Ozem|Ozem]] the sixth, [[people/David|David]] the seventh; ^15

and their sisters were [[people/Zeruiah|Zeruiah]] and [[people/Abigail_2|Abigail]].  The sons of Zeruiah:  Abishai, and [[people/Joab|Joab]], and [[people/Asahel|Asahel]], three. ^16

[[people/Abigail_2|Abigail]] bore [[people/Amasa|Amasa]]; and the father of Amasa was [[people/Ithra|Jether]] the Ishmaelite. ^17

[[people/Chelubai|Caleb]] the son of [[people/Hezron_2|Hezron]] became the father of [children] of [[people/Azubah_2|Azubah]] [his] wife, and of [[people/Jerioth|Jerioth]]; and these were her sons: [[people/Jesher|Jesher]], and [[people/Shobab_2|Shobab]], and [[people/Ardon|Ardon]]. ^18

[[people/Azubah_2|Azubah]] died, and [[people/Chelubai|Caleb]] took to him [[people/Ephrath|Ephrath]], who bore him [[people/Hur|Hur]]. ^19

[[people/Hur|Hur]] became the father of [[people/Uri|Uri]], and Uri became the father of [[people/Bezalel|Bezalel]]. ^20

Afterward [[people/Hezron_2|Hezron]] went in to the daughter of [[people/Machir|Machir]] the father of [[people/Gilead|Gilead]], whom he took [as wife] when he was sixty years old; and she bore him [[people/Segub_2|Segub]]. ^21

[[people/Segub_2|Segub]] became the father of [[people/Jair|Jair]], who had twenty-three cities in the land of Gilead. ^22

Geshur and Aram took the towns of Jair from them, with Kenath, and the villages of it, even sixty cities. All these were the sons of [[people/Machir|Machir]] the father of [[people/Gilead|Gilead]]. ^23

After that [[people/Hezron_2|Hezron]] was dead in Caleb Ephrathah, then [[people/Abijah_3|Abijah]] Hezron's wife bore him [[people/Ashhur|Ashhur]] the father of [[people/Tekoa|Tekoa]]. ^24

The sons of [[people/Jerahmeel|Jerahmeel]] the firstborn of Hezron were [[people/Ram_2|Ram]] the firstborn, and [[people/Bunah|Bunah]], and [[people/Oren|Oren]], and [[people/Ozem_2|Ozem]], [[people/Ahijah_4|Ahijah]]. ^25

[[people/Jerahmeel|Jerahmeel]] had another wife, whose name was [[people/Atarah|Atarah]]; she was the mother of [[people/Onam_2|Onam]]. ^26

The sons of [[people/Ram_2|Ram]] the firstborn of [[people/Jerahmeel|Jerahmeel]] were [[people/Maaz|Maaz]], and [[people/Jamin_2|Jamin]], and [[people/Eker|Eker]]. ^27

The sons of [[people/Onam_2|Onam]] were [[people/Shammai|Shammai]], and [[people/Jada|Jada]].  The sons of Shammai:  [[people/Nadab_3|Nadab]], and [[people/Abishur|Abishur]]. ^28

The name of the wife of [[people/Abishur|Abishur]] was [[people/Abihail_2|Abihail]]; and she bore him [[people/Ahban|Ahban]], and [[people/Molid|Molid]]. ^29

The sons of [[people/Nadab_3|Nadab]]:  [[people/Seled|Seled]], and [[people/Appaim|Appaim]]; but Seled died without children. ^30

The sons of [[people/Appaim|Appaim]]:  [[people/Ishi|Ishi]].  The sons of Ishi:  [[people/Sheshan|Sheshan]].  The sons of Sheshan:  [[people/Ahlai|Ahlai]]. ^31

The sons of [[people/Jada|Jada]] the brother of [[people/Shammai|Shammai]]:  [[people/Jether_2|Jether]], and [[people/Jonathan_6|Jonathan]]; and Jether died without children. ^32

The sons of [[people/Jonathan_6|Jonathan]]:  [[people/Peleth_2|Peleth]], and [[people/Zaza|Zaza]].  These were the sons of [[people/Jerahmeel|Jerahmeel]]. ^33

Now [[people/Sheshan|Sheshan]] had no sons, but daughters.  Sheshan had a servant, an Egyptian, whose name was [[people/Jarha|Jarha]]. ^34

[[people/Sheshan|Sheshan]] gave his daughter to [[people/Jarha|Jarha]] his servant as wife; and she bore him [[people/Attai|Attai]]. ^35

[[people/Attai|Attai]] became the father of [[people/Nathan_6|Nathan]], and Nathan became the father of [[people/Zabad|Zabad]], ^36

and [[people/Zabad|Zabad]] became the father of [[people/Ephlal|Ephlal]], and Ephlal became the father of [[people/Obed_2|Obed]], ^37

and [[people/Obed_2|Obed]] became the father of [[people/Jehu_3|Jehu]], and Jehu became the father of [[people/Azariah_5|Azariah]], ^38

and [[people/Azariah_5|Azariah]] became the father of [[people/Helez_2|Helez]], and Helez became the father of [[people/Eleasah|Eleasah]], ^39

and [[people/Eleasah|Eleasah]] became the father of [[people/Sismai|Sismai]], and Sismai became the father of [[people/Shallum_3|Shallum]], ^40

and [[people/Shallum_3|Shallum]] became the father of [[people/Jekamiah|Jekamiah]], and Jekamiah became the father of [[people/Elishama_4|Elishama]]. ^41

The sons of [[people/Chelubai|Caleb]] the brother of [[people/Jerahmeel|Jerahmeel]] were [[people/Mesha_2|Mesha]] his firstborn, who was the father of [[people/Ziph|Ziph]]; and the sons of [[people/Mareshah|Mareshah]] the father of [[people/Hebron_2|Hebron]]. ^42

The sons of [[people/Hebron_2|Hebron]]:  [[people/Korah_4|Korah]], and [[people/Tappuah|Tappuah]], and [[people/Rekem_2|Rekem]], and [[people/Shema|Shema]]. ^43

[[people/Shema|Shema]] became the father of [[people/Raham|Raham]], the father of [[people/Jorkeam|Jorkeam]]; and [[people/Rekem_2|Rekem]] became the father of [[people/Shammai_2|Shammai]]. ^44

The son of [[people/Shammai_2|Shammai]] was [[people/Maon|Maon]]; and Maon was the father of Beth Zur. ^45

[[people/Ephah_2|Ephah]], [[people/Chelubai|Caleb]]'s concubine, bore [[people/Haran_2|Haran]], and [[people/Moza|Moza]], and [[people/Gazez|Gazez]]; and Haran became the father of [[people/Gazez_2|Gazez]]. ^46

The sons of [[people/Jahdai|Jahdai]]:  [[people/Regem|Regem]], and Jothan, and [[people/Geshan|Geshan]], and [[people/Pelet|Pelet]], and [[people/Ephah_3|Ephah]], and [[people/Shaaph|Shaaph]]. ^47

[[people/Maacah_4|Maacah]], [[people/Chelubai|Caleb]]'s concubine, bore [[people/Sheber|Sheber]] and [[people/Tirhanah|Tirhanah]]. ^48

She bore also [[people/Shaaph_2|Shaaph]] the father of [[people/Madmannah|Madmannah]], [[people/Sheva_2|Sheva]] the father of [[people/Machbena|Machbena]], and the father of [[people/Gibea|Gibea]]; and the daughter of [[people/Chelubai|Caleb]] was [[people/Achsah_2|Achsah]]. ^49

These were the sons of [[people/Chelubai|Caleb]], the son of [[people/Hur|Hur]], the firstborn of Ephrathah:  [[people/Shobal_2|Shobal]] the father of Kiriath Jearim, ^50

[[people/Salma|Salma]] the father of Bethlehem, [[people/Hareph|Hareph]] the father of Beth Gader. ^51

[[people/Shobal_2|Shobal]] the father of Kiriath Jearim had sons:  [[people/Haroeh|Haroeh]], half of the Menuhoth. ^52

The families of Kiriath Jearim:  The Ithrites, and the Puthites, and the Shumathites, and the Mishraites; of them came the Zorathites and the Eshtaolites. ^53

The sons of [[people/Salma|Salma]]:  Bethlehem, and the Netophathites, Atroth Beth Joab, and half of the Manahathites, the Zorites. ^54

The families of scribes who lived at Jabez:  the Tirathites, the Shimeathites, the Sucathites.  These are the Kenites who came of Hammath, the father of the house of Rechab. ^55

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