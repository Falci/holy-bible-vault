---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 7
verses: 73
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
## Chapter 7
Now it happened, when the wall was built, and I had set up the doors, and the porters and the singers and the Levites were appointed, ^1

that I gave my brother [[people/Hanani_4|Hanani]], and [[people/Hananiah_8|Hananiah]] the governor of the castle, charge over Jerusalem; for he was a faithful man, and feared [[people/YHVH|God]] above many. ^2

I said to them, Don't let the gates of Jerusalem be opened until the sun be hot; and while they stand [on guard], let them shut the doors, and bar you them:  and appoint watches of the inhabitants of Jerusalem, everyone in his watch, and everyone [to be] over against his house. ^3

Now the city was wide and large; but the people were few therein, and the houses were not built. ^4

My [[people/YHVH|God]] put into my heart to gather together the nobles, and the rulers, and the people, that they might be reckoned by genealogy.  I found the book of the genealogy of those who came up at the first, and I found written therein: ^5

These are the children of the province, who went up out of the captivity of those who had been carried away, whom [[people/Nebuchadnezzar|Nebuchadnezzar]] the king of Babylon had carried away, and who returned to Jerusalem and to Judah, everyone to his city; ^6

who came with [[people/Zerubbabel_2|Zerubbabel]], [[people/Jeshua_3|Jeshua]], [[people/Nehemiah|Nehemiah]], [[people/Seraiah_6|Azariah]], [[people/Reelaiah|Raamiah]], [[people/Nahamani|Nahamani]], [[people/Mordecai|Mordecai]], [[people/Bilshan|Bilshan]], [[people/Mispar|Mispereth]], [[people/Bigvai|Bigvai]], [[people/Rehum|Nehum]], [[people/Baanah_3|Baanah]]. The number of the men of the people of Israel: ^7

The children of [[people/Parosh|Parosh]], two thousand one hundred seventy-two. ^8

The children of [[people/Shephatiah_5|Shephatiah]], three hundred seventy-two. ^9

The children of [[people/Arah_2|Arah]], six hundred fifty-two. ^10

The children of Pahathmoab, of the children of [[people/Jeshua_4|Jeshua]] and [[people/Joab_3|Joab]], two thousand eight hundred [and] eighteen. ^11

The children of [[people/Elam_4|Elam]], one thousand two hundred fifty-four. ^12

The children of [[people/Zattu|Zattu]], eight hundred forty-five. ^13

The children of [[people/Zaccai|Zaccai]], seven hundred sixty. ^14

The children of [[people/Bani_4|Binnui]], six hundred forty-eight. ^15

The children of [[people/Bebai|Bebai]], six hundred twenty-eight. ^16

The children of [[people/Azgad|Azgad]], two thousand three hundred twenty-two. ^17

The children of [[people/Adonikam|Adonikam]], six hundred sixty-seven. ^18

The children of [[people/Bigvai|Bigvai]], two thousand sixty-seven. ^19

The children of [[people/Adin|Adin]], six hundred fifty-five. ^20

The children of [[people/Ater|Ater]], of [[people/Hezekiah_2|Hezekiah]], ninety-eight. ^21

The children of [[people/Hashum|Hashum]], three hundred Twenty-eight. ^22

The children of [[people/Bezai|Bezai]], three hundred twenty-four. ^23

The children of [[people/Jorah|Hariph]], one hundred twelve. ^24

The children of [[people/Gibbar|Gibeon]], ninety-five. ^25

The men of Bethlehem and Netophah, one hundred eighty-eight. ^26

The men of Anathoth, one hundred twenty-eight. ^27

The men of Beth Azmaveth, forty-two. ^28

The men of Kiriath Jearim, Chephirah, and Beeroth, seven hundred forty-three. ^29

The men of Ramah and Geba, six hundred twenty-one. ^30

The men of Michmas, one hundred and twenty-two. ^31

The men of Bethel and Ai, a hundred twenty-three. ^32

The men of the other [[people/Nebo|Nebo]], fifty-two. ^33

The children of the other [[people/Elam_5|Elam]], one thousand two hundred fifty-four. ^34

The children of [[people/Harim_2|Harim]], three hundred twenty. ^35

The children of Jericho, three hundred forty-five. ^36

The children of Lod, Hadid, and Ono, seven hundred twenty-one. ^37

The children of [[people/Senaah|Senaah]], three thousand nine hundred thirty. ^38

The priests:  The children of [[people/Jedaiah_2|Jedaiah]], of the house of [[people/Jeshua|Jeshua]], nine hundred seventy-three. ^39

The children of [[people/Immer_2|Immer]], one thousand fifty-two. ^40

The children of [[people/Pashhur|Pashhur]], one thousand two hundred forty-seven. ^41

The children of [[people/Harim_3|Harim]], one thousand [and] seventeen. ^42

The Levites:  the children of [[people/Jeshua_5|Jeshua]], of [[people/Kadmiel|Kadmiel]], of the children of [[people/Hodaviah_5|Hodevah]], seventy-four. ^43

The singers:  the children of [[people/Asaph_3|Asaph]], one hundred forty-eight. ^44

The porters:  the children of [[people/Shallum_7|Shallum]], the children of [[people/Ater_2|Ater]], the children of [[people/Talmon|Talmon]], the children of [[people/Akkub_2|Akkub]], the children of [[people/Hatita|Hatita]], the children of [[people/Shobai|Shobai]], one hundred thirty-eight. ^45

The Nethinim:  the children of [[people/Ziha|Ziha]], the children of [[people/Hasupha|Hasupha]], the children of [[people/Tabbaoth|Tabbaoth]], ^46

the children of [[people/Keros|Keros]], the children of [[people/Siaha|Sia]], the children of [[people/Padon|Padon]], ^47

the children of [[people/Lebanah|Lebana]], the children of [[people/Hagabah|Hagaba]], the children of Salmai, ^48

the children of [[people/Hanan_4|Hanan]], the children of [[people/Giddel|Giddel]], the children of [[people/Gahar|Gahar]], ^49

the children of [[people/Reaiah_3|Reaiah]], the children of [[people/Rezin_2|Rezin]], the children of [[people/Nekoda|Nekoda]], ^50

the children of [[people/Gazzam|Gazzam]], the children of [[people/Uzza_2|Uzza]], the children of [[people/Paseah_2|Paseah]]. ^51

The children of [[people/Besai|Besai]], the children of [[people/Meunim|Meunim]], the children of [[people/Nephisim|Nephushesim]], ^52

the children of [[people/Bakbuk|Bakbuk]], the children of [[people/Hakupha|Hakupha]], the children of [[people/Harhur|Harhur]], ^53

the children of [[people/Bazluth|Bazlith]], the children of [[people/Mehida|Mehida]], the children of [[people/Harsha|Harsha]], ^54

the children of [[people/Barkos|Barkos]], the children of [[people/Sisera_2|Sisera]], the children of [[people/Temah|Temah]], ^55

the children of [[people/Neziah|Neziah]], the children of [[people/Hatipha|Hatipha]]. ^56

The children of [[people/Solomon|Solomon]]'s servants:  the children of [[people/Sotai|Sotai]], the children of [[people/Hassophereth|Sophereth]], the children of [[people/Peruda|Perida]], ^57

the children of Jaala, the children of [[people/Darkon|Darkon]], the children of [[people/Giddel_2|Giddel]], ^58

the children of [[people/Shephatiah_6|Shephatiah]], the children of [[people/Hattil|Hattil]], the children of Pochereth Hazzebaim, the children of [[people/Ami|Amon]]. ^59

All the Nethinim, and the children of [[people/Solomon|Solomon]]'s servants, were three hundred ninety-two. ^60

These were those who went up from Tel Melah, Tel Harsha, Cherub, Addon, and Immer; but they could not show their fathers' houses, nor their seed, whether they were of Israel: ^61

The children of [[people/Delaiah_3|Delaiah]], the children of [[people/Tobiah|Tobiah]], the children of [[people/Nekoda|Nekoda]], six hundred forty-two. ^62

Of the priests:  the children of [[people/Habaiah|Hobaiah]], the children of [[people/Hakkoz|Hakkoz]], the children of [[people/Barzillai_3|Barzillai]], who took a wife of the daughters of Barzillai the Gileadite, and was called after their name. ^63

These sought their register [among] those who were reckoned by genealogy, but it was not found:  therefore were they deemed polluted and put from the priesthood. ^64

The governor said to them, that they should not eat of the most holy things, until there stood up a priest with Urim and Thummim. ^65

The whole assembly together was forty-two thousand three hundred sixty, ^66

besides their male servants and their female servants, of whom there were seven thousand three hundred thirty-seven: and they had two hundred forty-five singing men and singing women. ^67

Their horses were seven hundred thirty-six; their mules, two hundred forty-five; ^68

[their] camels, four hundred thirty-five; [their] donkeys, six thousand seven hundred twenty. ^69

Some from among the heads of fathers' [houses] gave to the work. The governor gave to the treasury one thousand darics of gold, fifty basins, and five hundred thirty priests' garments. ^70

Some of the heads of fathers' [houses] gave into the treasury of the work twenty thousand darics of gold, and two thousand two hundred minas of silver. ^71

That which the rest of the people gave was twenty thousand darics of gold, and two thousand minas of silver, and sixty-seven priests' garments. ^72

So the priests, and the Levites, and the porters, and the singers, and some of the people, and the Nethinim, and all [[people/Jacob|Israel]], lived in their cities.  When the seventh month was come, the children of Israel were in their cities. ^73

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