---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 29
verses: 36
---
# 2 Chronicles 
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
## Chapter 29
[[people/Hezekiah|Hezekiah]] began to reign when he was twenty-five years old; and he reigned twenty-nine years in Jerusalem: and his mother's name was [[people/Abi|Abijah]], the daughter of [[people/Zechariah_2|Zechariah]]. ^1

He did that which was right in the eyes of Yahweh, according to all that [[people/David|David]] his father had done. ^2

He in the first year of his reign, in the first month, opened the doors of the house of Yahweh, and repaired them. ^3

He brought in the priests and the Levites, and gathered them together into the broad place on the east, ^4

and said to them, Hear me, you Levites; now sanctify yourselves, and sanctify the house of Yahweh, the God of your fathers, and carry forth the filthiness out of the holy place. ^5

For our fathers have trespassed, and done that which was evil in the sight of Yahweh our God, and have forsaken him, and have turned away their faces from the habitation of Yahweh, and turned their backs. ^6

Also they have shut up the doors of the porch, and put out the lamps, and have not burned incense nor offered burnt offerings in the holy place to the [[people/YHVH|God of Israel]]. ^7

Therefore the wrath of Yahweh was on Judah and Jerusalem, and he has delivered them to be tossed back and forth, to be an astonishment, and a hissing, as you see with your eyes. ^8

For, behold, our fathers have fallen by the sword, and our sons and our daughters and our wives are in captivity for this. ^9

Now it is in my heart to make a covenant with Yahweh, the God of Israel, that his fierce anger may turn away from us. ^10

My sons, don't be negligent now; for Yahweh has chosen you to stand before him, to minister to him, and that you should be his ministers, and burn incense. ^11

Then the Levites arose, [[people/Mahath|Mahath]], the son of [[people/Amasai|Amasai]], and [[people/Joel_8|Joel]] the son of [[people/Azariah_13|Azariah]], of the sons of the Kohathites; and of the sons of [[people/Merari|Merari]], [[people/Kishi|Kish]] the son of [[people/Abdi|Abdi]], and [[people/Azariah_14|Azariah]] the son of [[people/Jehallelel_2|Jehallelel]]; and of the Gershonites, [[people/Joah_2|Joah]] the son of [[people/Zimmah|Zimmah]], and [[people/Eden|Eden]] the son of [[people/Joah_2|Joah]]; ^12

and of the sons of [[people/Elzaphan|Elizaphan]], [[people/Shimri_4|Shimri]] and Jeuel; and of the sons of [[people/Asaph_2|Asaph]], [[people/Zechariah_14|Zechariah]] and [[people/Mattaniah_4|Mattaniah]]; ^13

and of the sons of [[people/Heman_2|Heman]], Jehuel and [[people/Shimei_12|Shimei]]; and of the sons of [[people/Jeduthun|Jeduthun]], [[people/Shemaiah_11|Shemaiah]] and [[people/Uzziel_5|Uzziel]]. ^14

They gathered their brothers, and sanctified themselves, and went in, according to the commandment of the king by the words of Yahweh, to cleanse the house of Yahweh. ^15

The priests went in to the inner part of the house of Yahweh, to cleanse it, and brought out all the uncleanness that they found in the temple of Yahweh into the court of the house of Yahweh. The Levites took it, to carry it out abroad to the brook Kidron. ^16

Now they began on the first [day] of the first month to sanctify, and on the eighth day of the month came they to the porch of Yahweh; and they sanctified the house of Yahweh in eight days: and on the sixteenth day of the first month they made an end. ^17

Then they went in to Hezekiah the king within [the palace], and said, We have cleansed all the house of Yahweh, and the altar of burnt offering, with all the vessels of it, and the table of show bread, with all the vessels of it. ^18

Moreover all the vessels, which king Ahaz in his reign did cast away when he trespassed, have we prepared and sanctified; and behold, they are before the altar of Yahweh. ^19

Then Hezekiah the king arose early, and gathered the princes of the city, and went up to the house of Yahweh. ^20

They brought seven bulls, and seven rams, and seven lambs, and seven male goats, for a sin offering for the kingdom and for the sanctuary and for Judah.  He commanded the priests the sons of [[people/Aaron|Aaron]] to offer them on the altar of Yahweh. ^21

So they killed the bulls, and the priests received the blood, and sprinkled it on the altar:  and they killed the rams, and sprinkled the blood on the altar:  they killed also the lambs, and sprinkled the blood on the altar. ^22

They brought near the male goats for the sin offering before the king and the assembly; and they laid their hands on them: ^23

and the priests killed them, and they made a sin offering with their blood on the altar, to make atonement for all Israel; for the king commanded [that] the burnt offering and the sin offering [should be made] for all Israel. ^24

He set the Levites in the house of Yahweh with cymbals, with stringed instruments, and with harps, according to the commandment of [[people/David|David]], and of [[people/Gad_2|Gad]] the king's seer, and [[people/Nathan_2|Nathan]] the prophet; for the commandment was of Yahweh by his prophets. ^25

The Levites stood with the instruments of [[people/David|David]], and the priests with the trumpets. ^26

[[people/Hezekiah|Hezekiah]] commanded to offer the burnt offering on the altar. When the burnt offering began, the song of Yahweh began also, and the trumpets, together with the instruments of [[people/David|David]] king of Israel. ^27

All the assembly worshiped, and the singers sang, and the trumpeters sounded; all this [continued] until the burnt offering was finished. ^28

When they had made an end of offering, the king and all who were present with him bowed themselves and worshiped. ^29

Moreover Hezekiah the king and the princes commanded the Levites to sing praises to Yahweh with the words of [[people/David|David]], and of [[people/Asaph_2|Asaph]] the seer.  They sang praises with gladness, and they bowed their heads and worshiped. ^30

Then [[people/Hezekiah|Hezekiah]] answered, Now you have consecrated yourselves to Yahweh; come near and bring sacrifices and thank offerings into the house of Yahweh.  The assembly brought in sacrifices and thank offerings; and as many as were of a willing heart [brought] burnt offerings. ^31

The number of the burnt offerings which the assembly brought was seventy bulls, one hundred rams, and two hundred lambs: all these were for a burnt offering to Yahweh. ^32

The consecrated things were six hundred oxen and three thousand sheep. ^33

But the priests were too few, so that they could not flay all the burnt offerings:  therefore their brothers the Levites helped them, until the work was ended, and until the priests had sanctified themselves; for the Levites were more upright in heart to sanctify themselves than the priests. ^34

Also the burnt offerings were in abundance, with the fat of the peace offerings, and with the drink offerings for every burnt offering.  So the service of the house of Yahweh was set in order. ^35

[[people/Hezekiah|Hezekiah]] rejoiced, and all the people, because of that which [[people/YHVH|God]] had prepared for the people:  for the thing was done suddenly. ^36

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