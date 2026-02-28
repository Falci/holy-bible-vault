---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 4
verses: 43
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
## Chapter 4
The sons of [[people/Judah|Judah]]:  [[people/Perez|Perez]], [[people/Hezron_2|Hezron]], and [[people/Carmi_2|Carmi]], and [[people/Hur|Hur]], and [[people/Shobal_2|Shobal]]. ^1

[[people/Reaiah|Reaiah]] the son of [[people/Shobal_2|Shobal]] became the father of [[people/Jahath|Jahath]]; and Jahath became the father of [[people/Ahumai|Ahumai]] and [[people/Lahad|Lahad]]. These are the families of the Zorathites. ^2

These were [the sons of] the father of [[people/Etam|Etam]]:  [[people/Jezreel|Jezreel]], and [[people/Ishma|Ishma]], and [[people/Idbash|Idbash]]; and the name of their sister was [[people/Hazzelelponi|Hazzelelponi]]; ^3

and [[people/Penuel|Penuel]] the father of [[people/Gedor|Gedor]], and [[people/Ezer_2|Ezer]] the father of [[people/Hushah|Hushah]]. These are the sons of [[people/Hur|Hur]], the firstborn of Ephrathah, the father of Bethlehem. ^4

[[people/Ashhur|Ashhur]] the father of [[people/Tekoa|Tekoa]] had two wives, [[people/Helah|Helah]] and [[people/Naarah|Naarah]]. ^5

[[people/Naarah|Naarah]] bore him [[people/Ahuzzam|Ahuzzam]], and [[people/Hepher_2|Hepher]], and [[people/Temeni|Temeni]], and [[people/Haahashtari|Haahashtari]]. These were the sons of Naarah. ^6

The sons of [[people/Helah|Helah]] were [[people/Zereth|Zereth]], [[people/Izhar_2|Izhar]], and [[people/Ethnan|Ethnan]]. ^7

Hakkoz became the father of [[people/Anub|Anub]], and [[people/Zobebah|Zobebah]], and the families of [[people/Aharhel|Aharhel]] the son of [[people/Harum|Harum]]. ^8

[[people/Jabez|Jabez]] was more honorable than his brothers:  and his mother named him Jabez, saying, Because I bore him with sorrow. ^9

[[people/Jabez|Jabez]] called on the [[people/YHVH|God]] of Israel, saying, Oh that you would bless me indeed, and enlarge my border, and that your hand might be with me, and that you would keep me from evil, that it not be to my sorrow!  God granted him that which he requested. ^10

[[people/Chelub|Chelub]] the brother of [[people/Shuhah|Shuhah]] became the father of [[people/Mehir|Mehir]], who was the father of [[people/Eshton|Eshton]]. ^11

[[people/Eshton|Eshton]] became the father of Beth Rapha, and [[people/Paseah|Paseah]], and [[people/Tehinnah|Tehinnah]] the father of Ir Nahash.  These are the men of Recah. ^12

The sons of [[people/Kenaz_2|Kenaz]]:  [[people/Othniel|Othniel]], and [[people/Seraiah_4|Seraiah]].  The sons of Othniel:  [[people/Hathath|Hathath]]. ^13

[[people/Meonothai|Meonothai]] became the father of [[people/Ophrah|Ophrah]]:  and [[people/Seraiah_4|Seraiah]] became the father of [[people/Joab_2|Joab]] the father of Ge Harashim; for they were craftsmen. ^14

The sons of [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]]:  [[people/Iru|Iru]], [[people/Elah_4|Elah]], and [[people/Naam|Naam]]; and the sons of Elah; and [[people/Kenaz_3|Kenaz]]. ^15

The sons of [[people/Jehallelel|Jehallelel]]:  [[people/Ziph_2|Ziph]], and [[people/Ziphah|Ziphah]], [[people/Tiria|Tiria]], and [[people/Asarel|Asarel]]. ^16

The sons of [[people/Ezrah|Ezrah]]:  [[people/Jether_3|Jether]], and [[people/Mered|Mered]], and [[people/Epher_2|Epher]], and [[people/Jalon|Jalon]]; and she bore [[people/Miriam_2|Miriam]], and [[people/Shammai_3|Shammai]], and [[people/Ishbah|Ishbah]] the father of [[people/Eshtemoa|Eshtemoa]]. ^17

His wife the Jewess bore [[people/Jered|Jered]] the father of [[people/Gedor_2|Gedor]], and [[people/Heber_3|Heber]] the father of [[people/Soco|Soco]], and [[people/Jekuthiel|Jekuthiel]] the father of [[people/Zanoah|Zanoah]]. These are the sons of Bithiah the daughter of Pharaoh, whom Mered took. ^18

The sons of the wife of [[people/Hodiah|Hodiah]], the sister of [[people/Naham|Naham]], were the father of [[people/Keilah|Keilah]] the Garmite, and [[people/Eshtemoa_2|Eshtemoa]] the Maacathite. ^19

The sons of [[people/Shimon|Shimon]]:  [[people/Amnon_2|Amnon]], and [[people/Rinnah|Rinnah]], Ben Hanan, and [[people/Tilon|Tilon]]. The sons of [[people/Ishi_2|Ishi]]:  [[people/Zoheth|Zoheth]], and Ben Zoheth. ^20

The sons of [[people/Shelah_2|Shelah]] the son of [[people/Judah|Judah]]:  [[people/Er_2|Er]] the father of [[people/Lecah|Lecah]], and [[people/Laadah|Laadah]] the father of [[people/Mareshah_2|Mareshah]], and the families of the house of those who worked fine linen, of the house of Ashbea; ^21

and [[people/Jokim|Jokim]], and the men of Cozeba, and [[people/Joash_5|Joash]], and [[people/Saraph|Saraph]], who had dominion in Moab, and Jashubilehem.  The records are ancient. ^22

These were the potters, and the inhabitants of Netaim and Gederah: there they lived with the king for his work. ^23

The sons of [[people/Simeon|Simeon]]:  [[people/Jemuel|Nemuel]], and [[people/Jamin|Jamin]], [[people/Jachin|Jarib]], [[people/Zohar_2|Zerah]], [[people/Shaul_2|Shaul]]; ^24

[[people/Shallum_5|Shallum]] his son, [[people/Mibsam_2|Mibsam]] his son, [[people/Mishma_2|Mishma]] his son. ^25

The sons of [[people/Mishma_2|Mishma]]:  [[people/Hammuel|Hammuel]] his son, [[people/Zaccur_2|Zaccur]] his son, [[people/Shimei_5|Shimei]] his son. ^26

[[people/Shimei_5|Shimei]] had sixteen sons and six daughters; but his brothers didn't have many children, neither did all their family multiply like the children of [[people/Judah|Judah]]. ^27

They lived at Beersheba, and Moladah, and Hazarshual, ^28

and at Bilhah, and at Ezem, and at Tolad, ^29

and at Bethuel, and at Hormah, and at Ziklag, ^30

and at Beth Marcaboth, and Hazar Susim, and at Beth Biri, and at Shaaraim.  These were their cities to the reign of [[people/David|David]]. ^31

Their villages were Etam, and Ain, Rimmon, and Tochen, and Ashan, five cities; ^32

and all their villages that were round about the same cities, to Baal.  These were their habitations, and they have their genealogy. ^33

[[people/Meshobab|Meshobab]], and [[people/Jamlech|Jamlech]], and [[people/Joshah|Joshah]] the son of [[people/Amaziah_2|Amaziah]], ^34

and [[people/Joel_2|Joel]], and [[people/Jehu_4|Jehu]] the son of [[people/Joshibiah|Joshibiah]], the son of [[people/Seraiah_5|Seraiah]], the son of [[people/Asiel|Asiel]], ^35

and [[people/Elioenai_2|Elioenai]], and [[people/Jaakobah|Jaakobah]], and [[people/Jeshohaiah|Jeshohaiah]], and [[people/Asaiah_2|Asaiah]], and [[people/Adiel|Adiel]], and [[people/Jesimiel|Jesimiel]], and [[people/Benaiah_3|Benaiah]], ^36

and [[people/Ziza|Ziza]] the son of [[people/Shiphi|Shiphi]], the son of [[people/Allon|Allon]], the son of [[people/Jedaiah|Jedaiah]], the son of [[people/Shimri|Shimri]], the son of [[people/Shemaiah_3|Shemaiah]]-- ^37

these mentioned by name were princes in their families: and their fathers' houses increased greatly. ^38

They went to the entrance of Gedor, even to the east side of the valley, to seek pasture for their flocks. ^39

They found fat pasture and good, and the land was wide, and quiet, and peaceable; for those who lived there before were of Ham. ^40

These written by name came in the days of [[people/Hezekiah|Hezekiah]] king of Judah, and struck their tents, and the Meunim who were found there, and destroyed them utterly to this day, and lived in their place; because there was pasture there for their flocks. ^41

Some of them, even of the sons of [[people/Simeon|Simeon]], five hundred men, went to Mount Seir, having for their captains [[people/Pelatiah_2|Pelatiah]], and [[people/Neariah_2|Neariah]], and [[people/Rephaiah_2|Rephaiah]], and [[people/Uzziel_2|Uzziel]], the sons of Ishi. ^42

They struck the remnant of the Amalekites who escaped, and have lived there to this day. ^43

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