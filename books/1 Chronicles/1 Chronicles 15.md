---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 15
verses: 29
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
## Chapter 15
[[[people/David|David]]] made him houses in the city of David; and he prepared a place for the ark of [[people/YHVH|God]], and pitched for it a tent. ^1

Then [[people/David|David]] said, None ought to carry the ark of [[people/YHVH|God]] but the Levites: for them has Yahweh chosen to carry the ark of God, and to minister to him forever. ^2

[[people/David|David]] assembled all Israel at Jerusalem, to bring up the ark of Yahweh to its place, which he had prepared for it. ^3

[[people/David|David]] gathered together the sons of [[people/Aaron|Aaron]], and the Levites: ^4

of the sons of [[people/Kohath|Kohath]], [[people/Uriel|Uriel]] the chief, and his brothers one hundred twenty; ^5

of the sons of [[people/Merari|Merari]], [[people/Asaiah_3|Asaiah]] the chief, and his brothers two hundred twenty; ^6

of the sons of [[people/Gershon|Gershom]], [[people/Joel_6|Joel]] the chief, and his brothers one hundred thirty; ^7

of the sons of [[people/Elizaphan|Elizaphan]], [[people/Shemaiah_7|Shemaiah]] the chief, and his brothers two hundred; ^8

of the sons of [[people/Hebron|Hebron]], [[people/Eliel_7|Eliel]] the chief, and his brothers eighty; ^9

of the sons of [[people/Uzziel|Uzziel]], [[people/Amminadab_2|Amminadab]] the chief, and his brothers one hundred twelve. ^10

[[people/David|David]] called for [[people/Zadok_3|Zadok]] and [[people/Abiathar|Abiathar]] the priests, and for the Levites, for [[people/Uriel|Uriel]], [[people/Asaiah_3|Asaiah]], and [[people/Joel_6|Joel]], [[people/Shemaiah_7|Shemaiah]], and [[people/Eliel_7|Eliel]], and [[people/Amminadab_2|Amminadab]], ^11

and said to them, You are the heads of the fathers' [houses] of the Levites:  sanctify yourselves, both you and your brothers, that you may bring up the ark of Yahweh, the God of Israel, to [the place] that I have prepared for it. ^12

For because you didn't carry it at the first, Yahweh our God made a breach on us, because we didn't seek him according to the ordinance. ^13

So the priests and the Levites sanctified themselves to bring up the ark of Yahweh, the God of Israel. ^14

The children of the Levites bore the ark of [[people/YHVH|God]] on their shoulders with the poles thereon, as [[people/Moses|Moses]] commanded according to the word of Yahweh. ^15

[[people/David|David]] spoke to the chief of the Levites to appoint their brothers the singers, with instruments of music, stringed instruments and harps and cymbals, sounding aloud and lifting up the voice with joy. ^16

So the Levites appointed [[people/Heman_2|Heman]] the son of [[people/Joel|Joel]]; and of his brothers, [[people/Asaph_2|Asaph]] the son of [[people/Berechiah_2|Berechiah]]; and of the sons of [[people/Merari|Merari]] their brothers, [[people/Ethan_3|Ethan]] the son of [[people/Kishi|Kushaiah]]; ^17

and with them their brothers of the second degree, [[people/Zechariah_5|Zechariah]], [[people/Ben|Ben]], and [[people/Jaaziel|Jaaziel]], and [[people/Shemiramoth|Shemiramoth]], and [[people/Jehiel|Jehiel]], and [[people/Unni|Unni]], [[people/Eliab_5|Eliab]], and [[people/Benaiah_4|Benaiah]], and [[people/Maaseiah|Maaseiah]], and [[people/Mattithiah_2|Mattithiah]], and [[people/Eliphelehu|Eliphelehu]], and [[people/Mikneiah|Mikneiah]], and Obed-Edom, and [[people/Jeiel_4|Jeiel]], the doorkeepers. ^18

So the singers, [[people/Heman_2|Heman]], [[people/Asaph_2|Asaph]], and [[people/Ethan_3|Ethan]], [were appointed] with cymbals of brass to sound aloud; ^19

and [[people/Zechariah_5|Zechariah]], and [[people/Aziel|Aziel]], and [[people/Shemiramoth|Shemiramoth]], and [[people/Jehiel|Jehiel]], and [[people/Unni|Unni]], and [[people/Eliab_5|Eliab]], and [[people/Maaseiah|Maaseiah]], and [[people/Benaiah_4|Benaiah]], with stringed instruments set to Alamoth; ^20

and [[people/Mattithiah_2|Mattithiah]], and [[people/Eliphelehu|Eliphelehu]], and [[people/Mikneiah|Mikneiah]], and Obed-Edom, and [[people/Jeiel_4|Jeiel]], and [[people/Azaziah|Azaziah]], with harps tuned to the eight-stringed lyre, to lead. ^21

[[people/Chenaniah|Chenaniah]], chief of the Levites, was over the song: he instructed about the song, because he was skillful. ^22

[[people/Berechiah_3|Berechiah]] and [[people/Elkanah_4|Elkanah]] were doorkeepers for the ark. ^23

[[people/Shebaniah|Shebaniah]], and [[people/Joshaphat_2|Joshaphat]], and [[people/Nethanel_3|Nethanel]], and [[people/Amasai|Amasai]], and [[people/Zechariah_5|Zechariah]], and [[people/Benaiah_4|Benaiah]], and [[people/Eliezer_4|Eliezer]], the priests, did blow the trumpets before the ark of [[people/YHVH|God]]:  and Obed-Edom and [[people/Jehiah|Jehiah]] were doorkeepers for the ark. ^24

So [[people/David|David]], and the elders of Israel, and the captains over thousands, went to bring up the ark of the covenant of Yahweh out of the house of Obed-Edom with joy. ^25

It happened, when [[people/YHVH|God]] helped the Levites who bore the ark of the covenant of Yahweh, that they sacrificed seven bulls and seven rams. ^26

[[people/David|David]] was clothed with a robe of fine linen, and all the Levites who bore the ark, and the singers, and [[people/Chenaniah|Chenaniah]] the master of the song [with] the singers: and David had on him an ephod of linen. ^27

Thus all Israel brought up the ark of the covenant of Yahweh with shouting, and with sound of the cornet, and with trumpets, and with cymbals, sounding aloud with stringed instruments and harps. ^28

It happened, as the ark of the covenant of Yahweh came to the city of [[people/David|David]], that [[people/Michal|Michal]] the daughter of [[people/Saul|Saul]] looked out at the window, and saw king David dancing and playing; and she despised him in her heart. ^29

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