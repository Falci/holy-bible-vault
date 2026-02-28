---
type: chapter
book: Ezra 
book_id: 15 
chapter: 10
verses: 44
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
## Chapter 10
Now while [[people/Ezra|Ezra]] prayed and made confession, weeping and casting himself down before the house of [[people/YHVH|God]], there was gathered together to him out of Israel a very great assembly of men and women and children; for the people wept very sore. ^1

[[people/Shecaniah_5|Shecaniah]] the son of [[people/Jehiel_6|Jehiel]], one of the sons of [[people/Elam_4|Elam]], answered [[people/Ezra|Ezra]], We have trespassed against our [[people/YHVH|God]], and have married foreign women of the peoples of the land: yet now there is hope for Israel concerning this thing. ^2

Now therefore let us make a covenant with our [[people/YHVH|God]] to put away all the wives, and such as are born of them, according to the counsel of my lord, and of those who tremble at the commandment of our God; and let it be done according to the law. ^3

Arise; for the matter belongs to you, and we are with you: be of good courage, and do it. ^4

Then arose [[people/Ezra|Ezra]], and made the chiefs of the priests, the Levites, and all Israel, to swear that they would do according to this word. So they swore. ^5

Then [[people/Ezra|Ezra]] rose up from before the house of [[people/YHVH|God]], and went into the chamber of [[people/Jehohanan|Jehohanan]] the son of [[people/Eliashib_3|Eliashib]]: and [when] he came there, he ate no bread, nor drank water; for he mourned because of the trespass of them of the captivity. ^6

They made proclamation throughout Judah and Jerusalem to all the children of the captivity, that they should gather themselves together to Jerusalem; ^7

and that whoever didn't come within three days, according to the counsel of the princes and the elders, all his substance should be forfeited, and himself separated from the assembly of the captivity. ^8

Then all the men of Judah and Benjamin gathered themselves together to Jerusalem within the three days; it was the ninth month, on the twentieth [day] of the month: and all the people sat in the broad place before the house of [[people/YHVH|God]], trembling because of this matter, and for the great rain. ^9

[[people/Ezra|Ezra]] the priest stood up, and said to them, You have trespassed, and have married foreign women, to increase the guilt of Israel. ^10

Now therefore make confession to Yahweh, the God of your fathers, and do his pleasure; and separate yourselves from the peoples of the land, and from the foreign women. ^11

Then all the assembly answered with a loud voice, As you have said concerning us, so must we do. ^12

But the people are many, and it is a time of much rain, and we are not able to stand outside:  neither is this a work of one day or two; for we have greatly transgressed in this matter. ^13

Let now our princes be appointed for all the assembly, and let all those who are in our cities who have married foreign women come at appointed times, and with them the elders of every city, and the judges of it, until the fierce wrath of our [[people/YHVH|God]] be turned from us, until this matter be dispatched. ^14

Only [[people/Jonathan_9|Jonathan]] the son of [[people/Asahel_4|Asahel]] and [[people/Jahzeiah|Jahzeiah]] the son of [[people/Tikvah_2|Tikvah]] stood up against this [matter]: and [[people/Meshullam_9|Meshullam]] and [[people/Shabbethai|Shabbethai]] the Levite helped them. ^15

The children of the captivity did so.  [[people/Ezra|Ezra]] the priest, [with] certain heads of fathers' [houses], after their fathers' houses, and all of them by their names, were set apart; and they sat down in the first day of the tenth month to examine the matter. ^16

They made an end with all the men who had married foreign women by the first day of the first month. ^17

Among the sons of the priests there were found who had married foreign women:  [namely], of the sons of [[people/Jeshua_3|Jeshua]], the son of [[people/Jozadak|Jozadak]], and his brothers, [[people/Maaseiah_6|Maaseiah]], and [[people/Eliezer_7|Eliezer]], and [[people/Jarib|Jarib]], and [[people/Gedaliah_3|Gedaliah]]. ^18

They gave their hand that they would put away their wives; and being guilty, [they offered] a ram of the flock for their guilt. ^19

Of the sons of [[people/Immer_2|Immer]]:  [[people/Hanani_3|Hanani]] and [[people/Zebadiah_9|Zebadiah]]. ^20

Of the sons of [[people/Harim_3|Harim]]:  [[people/Maaseiah_6|Maaseiah]], and [[people/Elijah_3|Elijah]], and [[people/Shemaiah_15|Shemaiah]], and [[people/Jehiel_7|Jehiel]], and [[people/Uzziah_2|Uzziah]]. ^21

Of the sons of [[people/Pashhur|Pashhur]]:  [[people/Elioenai_4|Elioenai]], [[people/Maaseiah_7|Maaseiah]], [[people/Ishmael_6|Ishmael]], Nethanel, [[people/Jozabad_6|Jozabad]], and [[people/Elasah|Elasah]]. ^22

Of the Levites:  [[people/Jozabad_7|Jozabad]], and [[people/Shimei_14|Shimei]], and [[people/Kelaiah|Kelaiah]] (the same is [[people/Kelaiah|Kelita]]), [[people/Pethahiah_2|Pethahiah]], [[people/Judah_2|Judah]], and [[people/Eliezer_7|Eliezer]]. ^23

Of the singers:  [[people/Eliashib_4|Eliashib]].  Of the porters:  [[people/Shallum_9|Shallum]], and [[people/Telem|Telem]], and [[people/Uri_3|Uri]]. ^24

Of Israel:  Of the sons of [[people/Parosh|Parosh]]:  [[people/Ramiah|Ramiah]], and [[people/Izziah|Izziah]], and [[people/Malchijah_4|Malchijah]], and [[people/Mijamin_2|Mijamin]], and [[people/Eleazar_7|Eleazar]], and [[people/Malchijah_5|Malchijah]], and [[people/Benaiah_7|Benaiah]]. ^25

Of the sons of [[people/Elam_4|Elam]]:  [[people/Mattaniah_5|Mattaniah]], [[people/Zechariah_18|Zechariah]], and [[people/Jehiel_8|Jehiel]], and [[people/Abdi_2|Abdi]], and [[people/Jeremoth_5|Jeremoth]], and [[people/Elijah_4|Elijah]]. ^26

Of the sons of [[people/Zattu|Zattu]]:  [[people/Elioenai_5|Elioenai]], [[people/Eliashib_5|Eliashib]], [[people/Mattaniah_6|Mattaniah]], and [[people/Jeremoth_6|Jeremoth]], and [[people/Zabad_4|Zabad]], and [[people/Aziza|Aziza]]. ^27

Of the sons of [[people/Bebai|Bebai]]:  [[people/Jehohanan_2|Jehohanan]], [[people/Hananiah_5|Hananiah]], [[people/Zabbai|Zabbai]], [[people/Athlai|Athlai]]. ^28

Of the sons of [[people/Bani_4|Bani]]:  [[people/Meshullam_10|Meshullam]], [[people/Malluch_2|Malluch]], and [[people/Adaiah_6|Adaiah]], [[people/Jashub|Jashub]], and [[people/Sheal|Sheal]], [[people/Jeremoth_7|Jeremoth]]. ^29

Of the sons of Pahathmoab:  [[people/Adna|Adna]], and [[people/Chelal|Chelal]], [[people/Benaiah_8|Benaiah]], [[people/Maaseiah_8|Maaseiah]], [[people/Mattaniah_7|Mattaniah]], [[people/Bezalel_2|Bezalel]], and [[people/Binnui_2|Binnui]], and [[people/Manasseh_4|Manasseh]]. ^30

[of] the sons of [[people/Harim_3|Harim]]:  [[people/Eliezer_8|Eliezer]], [[people/Isshijah|Isshijah]], [[people/Malchijah_6|Malchijah]], [[people/Shemaiah_16|Shemaiah]], [[people/Shimeon|Shimeon]], ^31

[[people/Benjamin_3|Benjamin]], [[people/Malluch_3|Malluch]], [[people/Shemariah_3|Shemariah]]. ^32

Of the sons of [[people/Hashum|Hashum]]:  [[people/Mattenai|Mattenai]], [[people/Mattattah|Mattattah]], [[people/Zabad_5|Zabad]], [[people/Eliphelet_6|Eliphelet]], [[people/Jeremai|Jeremai]], [[people/Manasseh_5|Manasseh]], [[people/Shimei_15|Shimei]]. ^33

Of the sons of [[people/Bani_4|Bani]]:  [[people/Maadai|Maadai]], [[people/Amram_2|Amram]], and [[people/Uel|Uel]], ^34

[[people/Benaiah_9|Benaiah]], [[people/Bedeiah|Bedeiah]], [[people/Cheluhi|Cheluhi]], ^35

[[people/Vaniah|Vaniah]], [[people/Meremoth_2|Meremoth]], [[people/Eliashib_6|Eliashib]], ^36

[[people/Mattaniah_8|Mattaniah]], [[people/Mattenai_2|Mattenai]], and [[people/Jaasu|Jaasu]], ^37

and [[people/Bani_5|Bani]], and [[people/Binnui_3|Binnui]], [[people/Shimei_16|Shimei]], ^38

and [[people/Shelemiah|Shelemiah]], and [[people/Nathan_8|Nathan]], and [[people/Adaiah_7|Adaiah]], ^39

[[people/Machnadebai|Machnadebai]], [[people/Shashai|Shashai]], [[people/Sharai|Sharai]], ^40

[[people/Azarel_3|Azarel]], and [[people/Shelemiah_2|Shelemiah]], [[people/Shemariah_4|Shemariah]], ^41

[[people/Shallum_10|Shallum]], [[people/Amariah_5|Amariah]], [[people/Joseph_4|Joseph]]. ^42

Of the sons of [[people/Nebo|Nebo]]:  [[people/Jeiel_8|Jeiel]], [[people/Mattithiah_4|Mattithiah]], [[people/Zabad_6|Zabad]], [[people/Zebina|Zebina]], Iddo, and [[people/Joel_9|Joel]], [[people/Benaiah_10|Benaiah]]. ^43

All these had taken foreign wives; and some of them had wives by whom they had children. ^44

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