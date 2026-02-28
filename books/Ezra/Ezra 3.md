---
type: chapter
book: Ezra 
book_id: 15 
chapter: 3
verses: 13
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
## Chapter 3
When the seventh month was come, and the children of [[people/Jacob|Israel]] were in the cities, the people gathered themselves together as one man to Jerusalem. ^1

Then stood up [[people/Jeshua_3|Jeshua]] the son of [[people/Jozadak|Jozadak]], and his brothers the priests, and [[people/Zerubbabel_2|Zerubbabel]] the son of [[people/Shealtiel_2|Shealtiel]], and his brothers, and built the altar of the [[people/YHVH|God of Israel]], to offer burnt offerings thereon, as it is written in the law of [[people/Moses|Moses]] the [[people/Moses|man of God]]. ^2

They set the altar on its base; for fear was on them because of the peoples of the countries:  and they offered burnt offerings thereon to Yahweh, even burnt offerings morning and evening. ^3

They kept the feast of tents, as it is written, and [offered] the daily burnt offerings by number, according to the ordinance, as the duty of every day required; ^4

and afterward the continual burnt offering, and [the offerings] of the new moons, and of all the set feasts of Yahweh that were consecrated, and of everyone who willingly offered a freewill offering to Yahweh. ^5

From the first day of the seventh month began they to offer burnt offerings to Yahweh:  but the foundation of the temple of Yahweh was not yet laid. ^6

They gave money also to the masons, and to the carpenters; and food, and drink, and oil, to them of Sidon, and to them of Tyre, to bring cedar trees from Lebanon to the sea, to Joppa, according to the grant that they had of [[people/Cyrus|Cyrus]] king of Persia. ^7

Now in the second year of their coming to the house of [[people/YHVH|God]] at Jerusalem, in the second month, began [[people/Zerubbabel_2|Zerubbabel]] the son of [[people/Shealtiel_2|Shealtiel]], and [[people/Jeshua_3|Jeshua]] the son of [[people/Jozadak|Jozadak]], and the rest of their brothers the priests and the Levites, and all those who were come out of the captivity to Jerusalem, and appointed the Levites, from twenty years old and upward, to have the oversight of the work of the house of Yahweh. ^8

Then stood [[people/Jeshua_3|Jeshua]] with his sons and his brothers, [[people/Kadmiel|Kadmiel]] and his sons, the sons of [[people/Judah|Judah]], together, to have the oversight of the workmen in the house of [[people/YHVH|God]]:  the sons of [[people/Hodaviah_5|Henadad]], with their sons and their brothers the Levites. ^9

When the builders laid the foundation of the temple of Yahweh, they set the priests in their clothing with trumpets, and the Levites the sons of [[people/Asaph_3|Asaph]] with cymbals, to praise Yahweh, after the order of David king of Israel. ^10

They sang one to another in praising and giving thanks to Yahweh, [saying], For he is good, for his loving kindness endures forever toward Israel.  All the people shouted with a great shout, when they praised Yahweh, because the foundation of the house of Yahweh was laid. ^11

But many of the priests and Levites and heads of fathers' [houses], the old men who had seen the first house, when the foundation of this house was laid before their eyes, wept with a loud voice; and many shouted aloud for joy: ^12

so that the people could not discern the noise of the shout of joy from the noise of the weeping of the people; for the people shouted with a loud shout, and the noise was heard afar off. ^13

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