---
type: chapter
book: Ezra 
book_id: 15 
chapter: 2
verses: 70
---
# Ezra 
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
Now these are the children of the province, who went up out of the captivity of those who had been carried away, whom [[people/Nebuchadnezzar|Nebuchadnezzar]] the king of Babylon had carried away to Babylon, and who returned to Jerusalem and Judah, everyone to his city; ^1

who came with [[people/Zerubbabel_2|Zerubbabel]], [[people/Jeshua_3|Jeshua]], [[people/Nehemiah|Nehemiah]], [[people/Seraiah_6|Seraiah]], [[people/Reelaiah|Reelaiah]], [[people/Mordecai|Mordecai]], [[people/Bilshan|Bilshan]], [[people/Mispar|Mispar]], [[people/Bigvai|Bigvai]], [[people/Rehum|Rehum]], [[people/Baanah_3|Baanah]]. The number of the men of the people of Israel: ^2

The children of [[people/Parosh|Parosh]], two thousand one hundred seventy-two. ^3

The children of [[people/Shephatiah_5|Shephatiah]], three hundred seventy-two. ^4

The children of [[people/Arah_2|Arah]], seven hundred seventy-five. ^5

The children of Pahathmoab, of the children of [[people/Jeshua_4|Jeshua]] [and] [[people/Joab_3|Joab]], two thousand eight hundred twelve. ^6

The children of [[people/Elam_4|Elam]], one thousand two hundred fifty-four. ^7

The children of [[people/Zattu|Zattu]], nine hundred forty-five. ^8

The children of [[people/Zaccai|Zaccai]], seven hundred sixty. ^9

The children of [[people/Bani_4|Bani]], six hundred forty-two. ^10

The children of [[people/Bebai|Bebai]], six hundred twenty-three. ^11

The children of [[people/Azgad|Azgad]], one thousand two hundred twenty-two. ^12

The children of [[people/Adonikam|Adonikam]], six hundred sixty-six. ^13

The children of [[people/Bigvai|Bigvai]], two thousand fifty-six. ^14

The children of [[people/Adin|Adin]], four hundred fifty-four. ^15

The children of [[people/Ater|Ater]], of [[people/Hezekiah_2|Hezekiah]], ninety-eight. ^16

The children of [[people/Bezai|Bezai]], three hundred twenty-three. ^17

The children of [[people/Jorah|Jorah]], one hundred twelve. ^18

The children of [[people/Hashum|Hashum]], two hundred Twenty-three. ^19

The children of [[people/Gibbar|Gibbar]], ninety-five. ^20

The children of Bethlehem, one hundred twenty-three. ^21

The men of Netophah, fifty-six. ^22

The men of Anathoth, one hundred twenty-eight. ^23

The children of [[people/Azmaveth_4|Azmaveth]], forty-two. ^24

The children of Kiriath Arim, Chephirah, and Beeroth, seven hundred forty-three. ^25

The children of Ramah and Geba, six hundred twenty-one. ^26

The men of Michmas, one hundred twenty-two. ^27

The men of Bethel and Ai, two hundred twenty-three. ^28

The children of [[people/Nebo|Nebo]], fifty-two. ^29

The children of [[people/Magbish|Magbish]], one hundred fifty-six. ^30

The children of the other [[people/Elam_5|Elam]], one thousand two hundred fifty-four. ^31

The children of [[people/Harim_2|Harim]], three hundred twenty. ^32

The children of Lod, Hadid, and Ono, seven hundred twenty-five. ^33

The children of Jericho, three hundred forty-five. ^34

The children of [[people/Senaah|Senaah]], three thousand six hundred thirty. ^35

The priests:  the children of [[people/Jedaiah_2|Jedaiah]], of the house of [[people/Jeshua|Jeshua]], nine hundred seventy-three. ^36

The children of [[people/Immer_2|Immer]], one thousand fifty-two. ^37

The children of [[people/Pashhur|Pashhur]], one thousand two hundred forty-seven. ^38

The children of [[people/Harim_3|Harim]], one thousand seventeen. ^39

The Levites:  the children of [[people/Jeshua_5|Jeshua]] and [[people/Kadmiel|Kadmiel]], of the children of [[people/Hodaviah_5|Hodaviah]], seventy-four. ^40

The singers:  the children of [[people/Asaph_3|Asaph]], one hundred twenty-eight. ^41

The children of the porters:  the children of [[people/Shallum_7|Shallum]], the children of [[people/Ater_2|Ater]], the children of [[people/Talmon|Talmon]], the children of [[people/Akkub_2|Akkub]], the children of [[people/Hatita|Hatita]], the children of [[people/Shobai|Shobai]], in all one hundred thirty-nine. ^42

The Nethinim:  the children of [[people/Ziha|Ziha]], the children of [[people/Hasupha|Hasupha]], the children of [[people/Tabbaoth|Tabbaoth]], ^43

the children of [[people/Keros|Keros]], the children of [[people/Siaha|Siaha]], the children of [[people/Padon|Padon]], ^44

the children of [[people/Lebanah|Lebanah]], the children of [[people/Hagabah|Hagabah]], the children of [[people/Akkub_3|Akkub]], ^45

the children of [[people/Hagab|Hagab]], the children of Shamlai, the children of [[people/Hanan_4|Hanan]], ^46

the children of [[people/Giddel|Giddel]], the children of [[people/Gahar|Gahar]], the children of [[people/Reaiah_3|Reaiah]], ^47

the children of [[people/Rezin_2|Rezin]], the children of [[people/Nekoda|Nekoda]], the children of [[people/Gazzam|Gazzam]], ^48

the children of [[people/Uzza_2|Uzza]], the children of [[people/Paseah_2|Paseah]], the children of [[people/Besai|Besai]], ^49

the children of [[people/Asnah|Asnah]], the children of [[people/Meunim|Meunim]], the children of [[people/Nephisim|Nephisim]], ^50

the children of [[people/Bakbuk|Bakbuk]], the children of [[people/Hakupha|Hakupha]], the children of [[people/Harhur|Harhur]], ^51

the children of [[people/Bazluth|Bazluth]], the children of [[people/Mehida|Mehida]], the children of [[people/Harsha|Harsha]], ^52

the children of [[people/Barkos|Barkos]], the children of [[people/Sisera_2|Sisera]], the children of [[people/Temah|Temah]], ^53

the children of [[people/Neziah|Neziah]], the children of [[people/Hatipha|Hatipha]]. ^54

The children of [[people/Solomon|Solomon]]'s servants:  the children of [[people/Sotai|Sotai]], the children of [[people/Hassophereth|Hassophereth]], the children of [[people/Peruda|Peruda]], ^55

the children of [[people/Jaalah|Jaalah]], the children of [[people/Darkon|Darkon]], the children of [[people/Giddel_2|Giddel]], ^56

the children of [[people/Shephatiah_6|Shephatiah]], the children of [[people/Hattil|Hattil]], the children of Pochereth Hazzebaim, the children of [[people/Ami|Ami]]. ^57

All the Nethinim, and the children of [[people/Solomon|Solomon]]'s servants, were three hundred ninety-two. ^58

These were those who went up from Tel Melah, Tel Harsha, Cherub, Addan, [and] Immer; but they could not show their fathers' houses, and their seed, whether they were of Israel: ^59

the children of [[people/Delaiah_3|Delaiah]], the children of [[people/Tobiah|Tobiah]], the children of [[people/Nekoda|Nekoda]], six hundred fifty-two. ^60

Of the children of the priests:  the children of [[people/Habaiah|Habaiah]], the children of [[people/Hakkoz|Hakkoz]], the children of [[people/Barzillai_3|Barzillai]], who took a wife of the daughters of Barzillai the Gileadite, and was called after their name. ^61

These sought their register [among] those who were reckoned by genealogy, but they were not found:  therefore were they deemed polluted and put from the priesthood. ^62

The governor said to them, that they should not eat of the most holy things, until there stood up a priest with Urim and with Thummim. ^63

The whole assembly together was forty-two thousand three hundred sixty, ^64

besides their male servants and their female servants, of whom there were seven thousand three hundred thirty-seven: and they had two hundred singing men and singing women. ^65

Their horses were seven hundred thirty-six; their mules, two hundred forty-five; ^66

their camels, four hundred thirty-five; [their] donkeys, six thousand seven hundred and twenty. ^67

Some of the heads of fathers' [houses], when they came to the house of Yahweh which is in Jerusalem, offered willingly for the house of [[people/YHVH|God]] to set it up in its place: ^68

they gave after their ability into the treasury of the work sixty-one thousand darics of gold, and five thousand minas of silver, and one hundred priests' garments. ^69

So the priests, and the Levites, and some of the people, and the singers, and the porters, and the Nethinim, lived in their cities, and all Israel in their cities. ^70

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