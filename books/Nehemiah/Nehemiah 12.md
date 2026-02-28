---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 12
verses: 47
---
# Nehemiah 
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
## Chapter 12
Now these are the priests and the Levites who went up with [[people/Zerubbabel_2|Zerubbabel]] the son of [[people/Shealtiel_2|Shealtiel]], and [[people/Jeshua_3|Jeshua]]:  [[people/Seraiah_6|Seraiah]], [[people/Jeremiah_7|Jeremiah]], [[people/Ezra|Ezra]], ^1

[[people/Amariah_6|Amariah]], [[people/Malluch_4|Malluch]], [[people/Hattush_3|Hattush]], ^2

[[people/Shecaniah_8|Shecaniah]], [[people/Rehum_4|Rehum]], [[people/Meremoth|Meremoth]], ^3

[[people/Iddo_5|Iddo]], [[people/Ginnethon|Ginnethoi]], [[people/Abijah_6|Abijah]], ^4

[[people/Mijamin_3|Mijamin]], [[people/Maaziah_2|Maadiah]], [[people/Bilgah_2|Bilgah]], ^5

[[people/Shemaiah_19|Shemaiah]], and [[people/Joiarib_3|Joiarib]], [[people/Jedaiah_5|Jedaiah]]. ^6

[[people/Sallu_3|Sallu]], [[people/Amok|Amok]], [[people/Hilkiah_6|Hilkiah]], [[people/Jedaiah_2|Jedaiah]].  These were the chiefs of the priests and of their brothers in the days of [[people/Jeshua_3|Jeshua]]. ^7

Moreover the Levites:  [[people/Jeshua_5|Jeshua]], [[people/Binnui_4|Binnui]], [[people/Kadmiel_2|Kadmiel]], [[people/Sherebiah_2|Sherebiah]], [[people/Judah_4|Judah]], [and] [[people/Mattaniah_9|Mattaniah]], who was over the thanksgiving, he and his brothers. ^8

Also [[people/Bakbukiah|Bakbukiah]] and Unno, their brothers, were over against them according to their offices. ^9

[[people/Jeshua_7|Jeshua]] became the father of [[people/Joiakim|Joiakim]], and Joiakim became the father of [[people/Eliashib_8|Eliashib]], and Eliashib became the father of [[people/Joiada_2|Joiada]], ^10

and [[people/Joiada_2|Joiada]] became the father of [[people/Jonathan_10|Jonathan]], and Jonathan became the father of [[people/Jaddua_2|Jaddua]]. ^11

In the days of [[people/Joiakim|Joiakim]] were priests, heads of fathers' [houses]: of [[people/Seraiah_8|Seraiah]], [[people/Meraiah|Meraiah]]; of [[people/Jeremiah_7|Jeremiah]], [[people/Hananiah_9|Hananiah]]; ^12

of [[people/Ezra|Ezra]], [[people/Meshullam_16|Meshullam]]; of [[people/Amariah_6|Amariah]], [[people/Jehohanan_4|Jehohanan]]; ^13

of [[people/Malluch_4|Malluchi]], [[people/Jonathan_11|Jonathan]]; of [[people/Shebaniah_3|Shebaniah]], [[people/Joseph_5|Joseph]]; ^14

of [[people/Harim_3|Harim]], [[people/Adna_2|Adna]]; of [[people/Meraioth_3|Meraioth]], [[people/Helkai|Helkai]]; ^15

of [[people/Iddo_5|Iddo]], [[people/Zechariah_13|Zechariah]]; of [[people/Ginnethon|Ginnethon]], [[people/Meshullam_13|Meshullam]]; ^16

of [[people/Abijah_6|Abijah]], [[people/Zichri_12|Zichri]]; of [[people/Miniamin_2|Miniamin]], of [[people/Moadiah|Moadiah]], [[people/Piltai|Piltai]]; ^17

of [[people/Bilgah_2|Bilgah]], [[people/Shammua_3|Shammua]]; of [[people/Shemaiah_19|Shemaiah]], [[people/Jehonathan_2|Jehonathan]]; ^18

and of [[people/Joiarib_3|Joiarib]], [[people/Mattenai_3|Mattenai]]; of [[people/Jedaiah_2|Jedaiah]], [[people/Uzzi_6|Uzzi]]; ^19

of [[people/Sallai_2|Sallai]], [[people/Kallai|Kallai]]; of [[people/Amok|Amok]], [[people/Eber_5|Eber]]; ^20

of [[people/Hilkiah_6|Hilkiah]], [[people/Hashabiah_8|Hashabiah]]; of [[people/Jedaiah_5|Jedaiah]], [[people/Nethanel_7|Nethanel]]. ^21

As for the Levites, in the days of [[people/Eliashib_8|Eliashib]], [[people/Joiada_2|Joiada]], and [[people/Jonathan_10|Johanan]], and [[people/Jaddua_2|Jaddua]], there were recorded the heads of fathers' [houses]; also the priests, in the reign of [[people/Darius|Darius the Persian]]. ^22

The sons of Levi, heads of fathers' [houses], were written in the book of the chronicles, even until the days of [[people/Jehohanan|Johanan]] the son of [[people/Eliashib_3|Eliashib]]. ^23

The chiefs of the Levites:  [[people/Hashabiah_7|Hashabiah]], [[people/Sherebiah_2|Sherebiah]], and [[people/Jeshua_7|Jeshua]] the son of [[people/Kadmiel|Kadmiel]], with their brothers over against them, to praise and give thanks, according to the commandment of [[people/David|David]] the [[people/David|man of God]], watch next to watch. ^24

[[people/Mattaniah_9|Mattaniah]], and [[people/Bakbukiah|Bakbukiah]], [[people/Obadiah_11|Obadiah]], [[people/Shallum_7|Meshullam]], [[people/Talmon|Talmon]], [[people/Akkub_2|Akkub]], were porters keeping the watch at the storehouses of the gates. ^25

These were in the days of [[people/Joiakim_2|Joiakim]] the son of [[people/Jeshua_3|Jeshua]], the son of [[people/Jozadak|Jozadak]], and in the days of [[people/Nehemiah|Nehemiah]] the governor, and of [[people/Ezra|Ezra]] the priest the scribe. ^26

At the dedication of the wall of Jerusalem they sought the Levites out of all their places, to bring them to Jerusalem, to keep the dedication with gladness, both with giving thanks, and with singing, with cymbals, stringed instruments, and with harps. ^27

The sons of the singers gathered themselves together, both out of the plain round about Jerusalem, and from the villages of the Netophathites; ^28

also from Beth Gilgal, and out of the fields of Geba and Azmaveth: for the singers had built them villages round about Jerusalem. ^29

The priests and the Levites purified themselves; and they purified the people, and the gates, and the wall. ^30

Then I brought up the princes of Judah on the wall, and appointed two great companies who gave thanks and went in procession. [One went] on the right hand on the wall toward the dung gate; ^31

and after them went [[people/Hoshaiah|Hoshaiah]], and half of the princes of Judah, ^32

and [[people/Seraiah_6|Azariah]], [[people/Ezra|Ezra]], and [[people/Meshullam_16|Meshullam]], ^33

[[people/Judah_4|Judah]], and [[people/Benjamin_4|Benjamin]], and [[people/Shemaiah_19|Shemaiah]], and [[people/Jeremiah_7|Jeremiah]], ^34

and certain of the priests' sons with trumpets: [[people/Zechariah_22|Zechariah]] the son of [[people/Jonathan_12|Jonathan]], the son of [[people/Shemaiah_14|Shemaiah]], the son of [[people/Mattaniah_4|Mattaniah]], the son of [[people/Micaiah_4|Micaiah]], the son of [[people/Zaccur_4|Zaccur]], the son of [[people/Asaph_2|Asaph]]; ^35

and his brothers, [[people/Shemaiah_19|Shemaiah]], and [[people/Azarel_4|Azarel]], [[people/Milalai|Milalai]], [[people/Gilalai|Gilalai]], [[people/Maai|Maai]], [[people/Nethanel_7|Nethanel]], and [[people/Judah_4|Judah]], [[people/Hanani_4|Hanani]], with the musical instruments of [[people/David|David]] the [[people/David|man of God]]; and [[people/Ezra|Ezra]] the scribe was before them. ^36

By the spring gate, and straight before them, they went up by the stairs of the city of [[people/David|David]], at the ascent of the wall, above the house of David, even to the water gate eastward. ^37

The other company of those who gave thanks went to meet them, and I after them, with the half of the people, on the wall, above the tower of the furnaces, even to the broad wall, ^38

and above the gate of Ephraim, and by the old gate, and by the fish gate, and the tower of Hananel, and the tower of Hammeah, even to the sheep gate:  and they stood still in the gate of the guard. ^39

So stood the two companies of those who gave thanks in the house of [[people/YHVH|God]], and I, and the half of the rulers with me; ^40

and the priests, [[people/Eliakim_3|Eliakim]], [[people/Maaseiah_13|Maaseiah]], [[people/Miniamin_3|Miniamin]], [[people/Micaiah_5|Micaiah]], [[people/Elioenai_6|Elioenai]], [[people/Zechariah_22|Zechariah]], and [[people/Hananiah_9|Hananiah]], with trumpets; ^41

and [[people/Maaseiah_10|Maaseiah]], and [[people/Shemaiah_19|Shemaiah]], and [[people/Eleazar_8|Eleazar]], and [[people/Uzzi_6|Uzzi]], and [[people/Jehohanan_4|Jehohanan]], and [[people/Malchijah_2|Malchijah]], and [[people/Elam_4|Elam]], and [[people/Ezer_5|Ezer]].  The singers sang loud, with [[people/Jezrahiah|Jezrahiah]] their overseer. ^42

They offered great sacrifices that day, and rejoiced; for [[people/YHVH|God]] had made them rejoice with great joy; and the women also and the children rejoiced:  so that the joy of Jerusalem was heard even afar off. ^43

On that day were men appointed over the chambers for the treasures, for the wave offerings, for the first fruits, and for the tithes, to gather into them, according to the fields of the cities, the portions appointed by the law for the priests and Levites: for Judah rejoiced for the priests and for the Levites who waited. ^44

They kept the charge of their [[people/YHVH|God]], and the charge of the purification, and [so did] the singers and the porters, according to the commandment of [[people/David|David]], and of [[people/Solomon|Solomon]] his son. ^45

For in the days of [[people/David|David]] and [[people/Asaph_2|Asaph]] of old there was a chief of the singers, and songs of praise and thanksgiving to [[people/YHVH|God]]. ^46

All Israel in the days of [[people/Zerubbabel_2|Zerubbabel]], and in the days of [[people/Nehemiah|Nehemiah]], gave the portions of the singers and the porters, as every day required:  and they set apart [that which was] for the Levites; and the Levites set apart [that which was] for the sons of [[people/Aaron|Aaron]]. ^47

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