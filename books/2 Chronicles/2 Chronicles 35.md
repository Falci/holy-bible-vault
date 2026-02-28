---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 35
verses: 27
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
## Chapter 35
[[people/Josiah|Josiah]] kept a Passover to Yahweh in Jerusalem:  and they killed the Passover on the fourteenth [day] of the first month. ^1

He set the priests in their offices, and encouraged them to the service of the house of Yahweh. ^2

He said to the Levites who taught all Israel, who were holy to Yahweh, Put the holy ark in the house which [[people/Solomon|Solomon]] the son of [[people/David|David]] king of Israel did build; there shall no more be a burden on your shoulders:  now serve Yahweh your God, and his people Israel. ^3

Prepare yourselves after your fathers' houses by your divisions, according to the writing of [[people/David|David]] king of Israel, and according to the writing of [[people/Solomon|Solomon]] his son. ^4

Stand in the holy place according to the divisions of the fathers' houses of your brothers the children of the people, and [let there be for each] a portion of a fathers' house of the Levites. ^5

Kill the Passover, and sanctify yourselves, and prepare for your brothers, to do according to the word of Yahweh by [[people/Moses|Moses]]. ^6

[[people/Josiah|Josiah]] gave to the children of the people, of the flock, lambs and kids, all of them for the Passover offerings, to all who were present, to the number of thirty thousand, and three thousand bulls:  these were of the king's substance. ^7

His princes gave for a freewill offering to the people, to the priests, and to the Levites.  [[people/Hilkiah_2|Hilkiah]] and [[people/Zechariah_15|Zechariah]] and [[people/Jehiel_4|Jehiel]], the rulers of the house of [[people/YHVH|God]], gave to the priests for the Passover offerings two thousand and six hundred [small livestock], and three hundred oxen. ^8

[[people/Conaniah|Conaniah]] also, and [[people/Shemaiah_12|Shemaiah]] and [[people/Nethanel_4|Nethanel]], his brothers, and [[people/Hashabiah_3|Hashabiah]] and [[people/Jeiel_7|Jeiel]] and [[people/Jozabad_4|Jozabad]], the chiefs of the Levites, gave to the Levites for the Passover offerings five thousand [small livestock], and five hundred oxen. ^9

So the service was prepared, and the priests stood in their place, and the Levites by their divisions, according to the king's commandment. ^10

They killed the Passover, and the priests sprinkled [the blood which they received] of their hand, and the Levites flayed them. ^11

They removed the burnt offerings, that they might give them according to the divisions of the fathers' houses of the children of the people, to offer to Yahweh, as it is written in the book of [[people/Moses|Moses]].  So did they with the oxen. ^12

They roasted the Passover with fire according to the ordinance: and the holy offerings boiled they in pots, and in caldrons, and in pans, and carried them quickly to all the children of the people. ^13

Afterward they prepared for themselves, and for the priests, because the priests the sons of [[people/Aaron|Aaron]] [were busied] in offering the burnt offerings and the fat until night: therefore the Levites prepared for themselves, and for the priests the sons of Aaron. ^14

The singers the sons of [[people/Asaph_3|Asaph]] were in their place, according to the commandment of [[people/David|David]], and Asaph, and [[people/Heman_2|Heman]], and [[people/Jeduthun|Jeduthun]] the king's seer; and the porters were at every gate: they didn't need to depart from their service; for their brothers the Levites prepared for them. ^15

So all the service of Yahweh was prepared the same day, to keep the Passover, and to offer burnt offerings on the altar of Yahweh, according to the commandment of king Josiah. ^16

The children of [[people/Jacob|Israel]] who were present kept the Passover at that time, and the feast of unleavened bread seven days. ^17

There was no Passover like that kept in Israel from the days of [[people/Samuel_2|Samuel]] the prophet; neither did any of the kings of Israel keep such a Passover as [[people/Josiah|Josiah]] kept, and the priests, and the Levites, and all Judah and Israel who were present, and the inhabitants of Jerusalem. ^18

In the eighteenth year of the reign of [[people/Josiah|Josiah]] was this Passover kept. ^19

After all this, when [[people/Josiah|Josiah]] had prepared the temple, [[people/Pharaoh Neco|Neco]] king of Egypt went up to fight against Carchemish by the Euphrates: and Josiah went out against him. ^20

But he sent ambassadors to him, saying, What have I to do with you, you king of Judah?  [I come] not against you this day, but against the house with which I have war; and [[people/YHVH|God]] has commanded me to make haste:  forbear you from [meddling with] God, who is with me, that he not destroy you. ^21

Nevertheless [[people/Josiah|Josiah]] would not turn his face from him, but disguised himself, that he might fight with him, and didn't listen to the words of [[people/Pharaoh Neco|Neco]] from the mouth of [[people/YHVH|God]], and came to fight in the valley of Megiddo. ^22

The archers shot at king Josiah; and the king said to his servants, Have me away; for I am sore wounded. ^23

So his servants took him out of the chariot, and put him in the second chariot that he had, and brought him to Jerusalem; and he died, and was buried in the tombs of his fathers. All Judah and Jerusalem mourned for [[people/Josiah|Josiah]]. ^24

[[people/Jeremiah_6|Jeremiah]] lamented for [[people/Josiah|Josiah]]:  and all the singing men and singing women spoke of Josiah in their lamentations to this day; and they made them an ordinance in Israel: and behold, they are written in the lamentations. ^25

Now the rest of the acts of [[people/Josiah|Josiah]], and his good deeds, according to that which is written in the law of Yahweh, ^26

and his acts, first and last, behold, they are written in the book of the kings of Israel and Judah. ^27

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