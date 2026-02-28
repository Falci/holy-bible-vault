---
type: chapter
book: Ezra 
book_id: 15 
chapter: 7
verses: 28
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
## Chapter 7
Now after these things, in the reign of [[people/Artaxerxes|Artaxerxes]] king of Persia, [[people/Ezra|Ezra]] the son of [[people/Seraiah_2|Seraiah]], the son of [[people/Azariah_7|Azariah]], the son of [[people/Hilkiah_3|Hilkiah]], ^1

the son of [[people/Shallum_6|Shallum]], the son of [[people/Zadok_3|Zadok]], the son of [[people/Ahitub_2|Ahitub]], ^2

the son of [[people/Amariah|Amariah]], the son of [[people/Azariah|Azariah]], the son of [[people/Meraioth|Meraioth]], ^3

the son of [[people/Zerahiah|Zerahiah]], the son of [[people/Uzzi|Uzzi]], the son of [[people/Bukki_2|Bukki]], ^4

the son of [[people/Abishua|Abishua]], the son of [[people/Phinehas|Phinehas]], the son of [[people/Eleazar|Eleazar]], the son of [[people/Aaron|Aaron]] the chief priest; ^5

this [[people/Ezra|Ezra]] went up from Babylon:  and he was a ready scribe in the law of [[people/Moses|Moses]], which Yahweh, the God of Israel, had given; and the king granted him all his request, according to the hand of Yahweh his God on him. ^6

There went up some of the children of [[people/Jacob|Israel]], and of the priests, and the Levites, and the singers, and the porters, and the Nethinim, to Jerusalem, in the seventh year of Artaxerxes the king. ^7

He came to Jerusalem in the fifth month, which was in the seventh year of the king. ^8

For on the first [day] of the first month began he to go up from Babylon; and on the first [day] of the fifth month came he to Jerusalem, according to the good hand of his [[people/YHVH|God]] on him. ^9

For [[people/Ezra|Ezra]] had set his heart to seek the law of Yahweh, and to do it, and to teach in Israel statutes and ordinances. ^10

Now this is the copy of the letter that the king Artaxerxes gave to [[people/Ezra|Ezra]] the priest, the scribe, even the scribe of the words of the commandments of Yahweh, and of his statutes to Israel: ^11

[[people/Artaxerxes|Artaxerxes]], [[people/Artaxerxes|king of kings]], to [[people/Ezra|Ezra]] the priest, the scribe of the law of the [[people/YHVH|God]] of heaven, perfect and so forth. ^12

I make a decree, that all those of the people of Israel, and their priests and the Levites, in my realm, who are minded of their own free will to go to Jerusalem, go with you. ^13

Because you are sent of the king and his seven counselors, to inquire concerning Judah and Jerusalem, according to the law of your [[people/YHVH|God]] which is in your hand, ^14

and to carry the silver and gold, which the king and his counselors have freely offered to the [[people/YHVH|God of Israel]], whose habitation is in Jerusalem, ^15

and all the silver and gold that you shall find in all the province of Babylon, with the freewill offering of the people, and of the priests, offering willingly for the house of their [[people/YHVH|God]] which is in Jerusalem; ^16

therefore you shall with all diligence buy with this money bulls, rams, lambs, with their meal offerings and their drink offerings, and shall offer them on the altar of the house of your [[people/YHVH|God]] which is in Jerusalem. ^17

Whatever shall seem good to you and to your brothers to do with the rest of the silver and the gold, that do you after the will of your [[people/YHVH|God]]. ^18

The vessels that are given you for the service of the house of your [[people/YHVH|God]], deliver you before the [[people/YHVH|God of Jerusalem]]. ^19

Whatever more shall be needful for the house of your [[people/YHVH|God]], which you shall have occasion to bestow, bestow it out of the king's treasure house. ^20

I, even I Artaxerxes the king, do make a decree to all the treasurers who are beyond the River, that whatever [[people/Ezra|Ezra]] the priest, the scribe of the law of the [[people/YHVH|God of heaven]], shall require of you, it be done with all diligence, ^21

to one hundred talents of silver, and to one hundred measures of wheat, and to one hundred baths of wine, and to one hundred baths of oil, and salt without prescribing how much. ^22

Whatever is commanded by the [[people/YHVH|God of heaven]], let it be done exactly for the house of the God of heaven; for why should there be wrath against the realm of the king and his sons? ^23

Also we inform you, that touching any of the priests and Levites, the singers, porters, Nethinim, or servants of this house of [[people/YHVH|God]], it shall not be lawful to impose tribute, custom, or toll, on them. ^24

You, [[people/Ezra|Ezra]], after the wisdom of your [[people/YHVH|God]] who is in your hand, appoint magistrates and judges, who may judge all the people who are beyond the River, all such as know the laws of your God; and teach you him who doesn't know them. ^25

Whoever will not do the law of your [[people/YHVH|God]], and the law of the king, let judgment be executed on him with all diligence, whether it be to death, or to banishment, or to confiscation of goods, or to imprisonment. ^26

Blessed be Yahweh, the God of our fathers, who has put such a thing as this in the king's heart, to beautify the house of Yahweh which is in Jerusalem; ^27

and has extended loving kindness to me before the king, and his counselors, and before all the king's mighty princes. I was strengthened according to the hand of Yahweh my God on me, and I gathered together out of Israel chief men to go up with me. ^28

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