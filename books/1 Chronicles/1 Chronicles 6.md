---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 6
verses: 81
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
## Chapter 6
The sons of [[people/Levi|Levi]]:  [[people/Gershon|Gershon]], [[people/Kohath|Kohath]], and [[people/Merari|Merari]]. ^1

The sons of [[people/Kohath|Kohath]]:  [[people/Amram|Amram]], [[people/Izhar|Izhar]], and [[people/Hebron|Hebron]], and [[people/Uzziel|Uzziel]]. ^2

The children of [[people/Amram|Amram]]:  [[people/Aaron|Aaron]], and [[people/Moses|Moses]], and [[people/Miriam|Miriam]]. The sons of Aaron:  [[people/Nadab|Nadab]], and [[people/Abihu|Abihu]], [[people/Eleazar|Eleazar]], and [[people/Ithamar|Ithamar]]. ^3

[[people/Eleazar|Eleazar]] became the father of [[people/Phinehas|Phinehas]], Phinehas became the father of [[people/Abishua|Abishua]], ^4

and [[people/Abishua|Abishua]] became the father of [[people/Bukki_2|Bukki]], and Bukki became the father of [[people/Uzzi|Uzzi]], ^5

and [[people/Uzzi|Uzzi]] became the father of [[people/Zerahiah|Zerahiah]], and Zerahiah became the father of [[people/Meraioth|Meraioth]], ^6

[[people/Meraioth|Meraioth]] became the father of [[people/Amariah|Amariah]], and Amariah became the father of [[people/Ahitub_2|Ahitub]], ^7

and [[people/Ahitub_2|Ahitub]] became the father of [[people/Zadok|Zadok]], and Zadok became the father of [[people/Ahimaaz_2|Ahimaaz]], ^8

and [[people/Ahimaaz_2|Ahimaaz]] became the father of [[people/Azariah_6|Azariah]], and Azariah became the father of [[people/Johanan_3|Johanan]], ^9

and [[people/Johanan_3|Johanan]] became the father of [[people/Azariah|Azariah]], (he it is who executed the priest's office in the house that [[people/Solomon|Solomon]] built in Jerusalem), ^10

and [[people/Azariah|Azariah]] became the father of [[people/Amariah_2|Amariah]], and Amariah became the father of [[people/Ahitub_3|Ahitub]], ^11

and [[people/Ahitub_3|Ahitub]] became the father of [[people/Zadok_3|Zadok]], and Zadok became the father of [[people/Shallum_6|Shallum]], ^12

and [[people/Shallum_6|Shallum]] became the father of [[people/Hilkiah_3|Hilkiah]], and Hilkiah became the father of [[people/Azariah_7|Azariah]], ^13

and [[people/Azariah_7|Azariah]] became the father of [[people/Seraiah_5|Seraiah]], and Seraiah became the father of [[people/Jehozadak|Jehozadak]]; ^14

[[people/Jehozadak|Jehozadak]] went [into captivity], when Yahweh carried away Judah and Jerusalem by the hand of [[people/Nebuchadnezzar|Nebuchadnezzar]]. ^15

The sons of [[people/Levi|Levi]]:  [[people/Gershon|Gershom]], [[people/Kohath|Kohath]], and [[people/Merari|Merari]]. ^16

These are the names of the sons of [[people/Gershon|Gershom]]:  [[people/Libni|Libni]] and [[people/Shimei|Shimei]]. ^17

The sons of [[people/Kohath|Kohath]] were [[people/Amram|Amram]], and [[people/Izhar|Izhar]], and [[people/Hebron|Hebron]], and [[people/Uzziel|Uzziel]]. ^18

The sons of [[people/Merari|Merari]]:  [[people/Mahli|Mahli]] and [[people/Mushi|Mushi]].  These are the families of the Levites according to their fathers' [houses]. ^19

Of [[people/Gershon|Gershom]]:  [[people/Libni|Libni]] his son, [[people/Jahath_2|Jahath]] his son, [[people/Zimmah|Zimmah]] his son, ^20

[[people/Joah_2|Joah]] his son, [[people/Iddo_2|Iddo]] his son, [[people/Zerah_4|Zerah]] his son, [[people/Jeatherai|Jeatherai]] his son. ^21

The sons of [[people/Kohath|Kohath]]:  [[people/Izhar|Amminadab]] his son, [[people/Korah_3|Korah]] his son, [[people/Assir|Assir]] his son, ^22

[[people/Elkanah_3|Elkanah]] his son, and [[people/Ebiasaph|Ebiasaph]] his son, and [[people/Assir_2|Assir]] his son, ^23

[[people/Tahath|Tahath]] his son, [[people/Uriel|Uriel]] his son, [[people/Uzziah|Uzziah]] his son, and [[people/Shaul_3|Shaul]] his son. ^24

The sons of [[people/Elkanah_4|Elkanah]]:  [[people/Amasai|Amasai]], and [[people/Ahimoth|Ahimoth]]. ^25

As for [[people/Elkanah_5|Elkanah]], the sons of Elkanah:  [[people/Zuph|Zophai]] his son, and [[people/Tohu|Nahath]] his son, ^26

[[people/Elihu|Eliab]] his son, [[people/Jeroham|Jeroham]] his son, [[people/Elkanah_2|Elkanah]] his son. ^27

The sons of [[people/Samuel_2|Samuel]]:  the firstborn [[[people/Joel|Joel]]], and the second [[people/Abijah|Abijah]]. ^28

The sons of [[people/Merari|Merari]]:  [[people/Mahli|Mahli]], [[people/Libni_2|Libni]] his son, [[people/Shimei_7|Shimei]] his son, [[people/Uzzah_2|Uzzah]] his son, ^29

[[people/Shimea|Shimea]] his son, [[people/Haggiah|Haggiah]] his son, [[people/Asaiah_3|Asaiah]] his son. ^30

These are they whom [[people/David|David]] set over the service of song in the house of Yahweh, after that the ark had rest. ^31

They ministered with song before the tent of the tent of meeting, until [[people/Solomon|Solomon]] had built the house of Yahweh in Jerusalem: and they waited on their office according to their order. ^32

These are those who waited, and their sons.  Of the sons of the Kohathites:  [[people/Heman_2|Heman]] the singer, the son of [[people/Joel|Joel]], the son of [[people/Samuel_2|Samuel]], ^33

the son of [[people/Elkanah_2|Elkanah]], the son of [[people/Jeroham|Jeroham]], the son of [[people/Elihu|Eliel]], the son of [[people/Tohu|Toah]], ^34

the son of Zuph, the son of [[people/Elkanah_5|Elkanah]], the son of [[people/Mahath|Mahath]], the son of [[people/Amasai|Amasai]], ^35

the son of [[people/Elkanah_4|Elkanah]], the son of [[people/Shaul_3|Joel]], the son of [[people/Uzziah|Azariah]], the son of [[people/Uriel|Zephaniah]], ^36

the son of [[people/Tahath|Tahath]], the son of [[people/Assir_2|Assir]], the son of [[people/Ebiasaph|Ebiasaph]], the son of [[people/Korah_3|Korah]], ^37

the son of [[people/Izhar|Izhar]], the son of [[people/Kohath|Kohath]], the son of [[people/Levi|Levi]], the son of [[people/Jacob|Israel]]. ^38

His brother [[people/Asaph_2|Asaph]], who stood on his right hand, even Asaph the son of [[people/Berechiah_2|Berechiah]], the son of [[people/Shimea_2|Shimea]], ^39

the son of [[people/Michael_3|Michael]], the son of [[people/Baaseiah|Baaseiah]], the son of [[people/Malchijah|Malchijah]], ^40

the son of [[people/Ethni|Ethni]], the son of [[people/Zerah_5|Zerah]], the son of [[people/Adaiah_2|Adaiah]], ^41

the son of [[people/Ethan_2|Ethan]], the son of [[people/Zimmah_2|Zimmah]], the son of [[people/Shimei_8|Shimei]], ^42

the son of [[people/Jahath_3|Jahath]], the son of Gershom, the son of [[people/Levi|Levi]]. ^43

On the left hand their brothers the sons of [[people/Merari|Merari]]:  [[people/Ethan_3|Ethan]] the son of [[people/Kishi|Kishi]], the son of [[people/Abdi|Abdi]], the son of [[people/Malluch|Malluch]], ^44

the son of [[people/Hashabiah|Hashabiah]], the son of [[people/Amaziah_3|Amaziah]], the son of [[people/Hilkiah_4|Hilkiah]], ^45

the son of [[people/Amzi|Amzi]], the son of [[people/Bani_2|Bani]], the son of [[people/Shemer_2|Shemer]], ^46

the son of [[people/Mahli_2|Mahli]], the son of [[people/Mushi|Mushi]], the son of [[people/Merari|Merari]], the son of [[people/Levi|Levi]]. ^47

Their brothers the Levites were appointed for all the service of the tent of the house of [[people/YHVH|God]]. ^48

But [[people/Aaron|Aaron]] and his sons offered on the altar of burnt offering, and on the altar of incense, for all the work of the most holy place, and to make atonement for Israel, according to all that [[people/Moses|Moses]] [[people/Moses|the servant of God]] had commanded. ^49

These are the sons of [[people/Aaron|Aaron]]:  [[people/Eleazar|Eleazar]] his son, [[people/Phinehas|Phinehas]] his son, [[people/Abishua|Abishua]] his son, ^50

[[people/Bukki_2|Bukki]] his son, [[people/Uzzi|Uzzi]] his son, [[people/Zerahiah|Zerahiah]] his son, ^51

[[people/Meraioth|Meraioth]] his son, [[people/Amariah|Amariah]] his son, [[people/Ahitub_2|Ahitub]] his son, ^52

[[people/Zadok|Zadok]] his son, [[people/Ahimaaz_2|Ahimaaz]] his son. ^53

Now these are their dwelling places according to their encampments in their borders:  to the sons of [[people/Aaron|Aaron]], of the families of the Kohathites (for theirs was the [first] lot), ^54

to them they gave Hebron in the land of Judah, and the suburbs of it round about it; ^55

but the fields of the city, and the villages of it, they gave to [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]]. ^56

To the sons of [[people/Aaron|Aaron]] they gave the cities of refuge, Hebron; Libnah also with its suburbs, and Jattir, and Eshtemoa with its suburbs, ^57

and Hilen with its suburbs, Debir with its suburbs, ^58

and Ashan with its suburbs, and Beth Shemesh with its suburbs; ^59

and out of the tribe of [[people/Benjamin|Benjamin]], Geba with its suburbs, and Allemeth with its suburbs, and Anathoth with its suburbs. All their cities throughout their families were thirteen cities. ^60

To the rest of the sons of [[people/Kohath|Kohath]] [were given] by lot, out of the family of the tribe, out of the half-tribe, the half of [[people/Manasseh|Manasseh]], ten cities. ^61

To the sons of [[people/Gershon|Gershom]], according to their families, out of the tribe of [[people/Issachar|Issachar]], and out of the tribe of [[people/Asher|Asher]], and out of the tribe of [[people/Naphtali|Naphtali]], and out of the tribe of [[people/Manasseh|Manasseh]] in Bashan, thirteen cities. ^62

To the sons of [[people/Merari|Merari]] [were given] by lot, according to their families, out of the tribe of [[people/Reuben|Reuben]], and out of the tribe of [[people/Gad|Gad]], and out of the tribe of [[people/Zebulun|Zebulun]], twelve cities. ^63

The children of [[people/Jacob|Israel]] gave to the Levites the cities with their suburbs. ^64

They gave by lot out of the tribe of the children of [[people/Judah|Judah]], and out of the tribe of the children of [[people/Simeon|Simeon]], and out of the tribe of the children of [[people/Benjamin|Benjamin]], these cities which are mentioned by name. ^65

Some of the families of the sons of [[people/Kohath|Kohath]] had cities of their borders out of the tribe of [[people/Ephraim|Ephraim]]. ^66

They gave to them the cities of refuge, Shechem in the hill country of Ephraim with its suburbs; Gezer also with its suburbs, ^67

and Jokmeam with its suburbs, and Beth Horon with its suburbs, ^68

and Aijalon with its suburbs, and Gath Rimmon with its suburbs; ^69

and out of the half-tribe of [[people/Manasseh|Manasseh]], Aner with its suburbs, and Bileam with its suburbs, for the rest of the family of the sons of [[people/Kohath|Kohath]]. ^70

To the sons of [[people/Gershon|Gershom]] [were given], out of the family of the half-tribe of [[people/Manasseh|Manasseh]], Golan in Bashan with its suburbs, and Ashtaroth with its suburbs; ^71

and out of the tribe of [[people/Issachar|Issachar]], Kedesh with its suburbs, Daberath with its suburbs, ^72

and Ramoth with its suburbs, and Anem with its suburbs; ^73

and out of the tribe of [[people/Asher|Asher]], Mashal with its suburbs, and Abdon with its suburbs, ^74

and Hukok with its suburbs, and Rehob with its suburbs; ^75

and out of the tribe of [[people/Naphtali|Naphtali]], Kedesh in Galilee with its suburbs, and Hammon with its suburbs, and Kiriathaim with its suburbs. ^76

To the rest of [the Levites], the sons of [[people/Merari|Merari]], [were given], out of the tribe of [[people/Zebulun|Zebulun]], Rimmono with its suburbs, Tabor with its suburbs; ^77

and beyond the Jordan at Jericho, on the east side of the Jordan, [were given them], out of the tribe of [[people/Reuben|Reuben]], Bezer in the wilderness with its suburbs, and Jahzah with its suburbs, ^78

and Kedemoth with its suburbs, and Mephaath with its suburbs; ^79

and out of the tribe of [[people/Gad|Gad]], Ramoth in Gilead with its suburbs, and Mahanaim with its suburbs, ^80

and Heshbon with its suburbs, and Jazer with its suburbs. ^81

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