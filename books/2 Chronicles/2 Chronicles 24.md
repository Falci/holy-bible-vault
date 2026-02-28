---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 24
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
## Chapter 24
[[people/Joash_3|Joash]] was seven years old when he began to reign; and he reigned forty years in Jerusalem:  and his mother's name was [[people/Zibiah|Zibiah]], of Beersheba. ^1

[[people/Joash_3|Joash]] did that which was right in the eyes of Yahweh all the days of [[people/Jehoiada_2|Jehoiada]] the priest. ^2

[[people/Jehoiada_2|Jehoiada]] took for him two wives; and he became the father of sons and daughters. ^3

It happened after this, that [[people/Joash_3|Joash]] was minded to restore the house of Yahweh. ^4

He gathered together the priests and the Levites, and said to them, Go out to the cities of Judah, and gather of all Israel money to repair the house of your [[people/YHVH|God]] from year to year; and see that you hasten the matter. However the Levites didn't hurry. ^5

The king called for [[people/Jehoiada_2|Jehoiada]] the chief, and said to him, Why haven't you required of the Levites to bring in out of Judah and out of Jerusalem the tax of [[people/Moses|Moses]] the servant of Yahweh, and of the assembly of Israel, for the tent of the testimony? ^6

For the sons of [[people/Athaliah|Athaliah]], that wicked woman, had broken up the house of [[people/YHVH|God]]; and also all the dedicated things of the house of Yahweh did they bestow on the Baals. ^7

So the king commanded, and they made a chest, and set it outside at the gate of the house of Yahweh. ^8

They made a proclamation through Judah and Jerusalem, to bring in for Yahweh the tax that [[people/Moses|Moses]] [[people/Moses|the servant of God]] laid on Israel in the wilderness. ^9

All the princes and all the people rejoiced, and brought in, and cast into the chest, until they had made an end. ^10

It was so, that whenever the chest was brought to the king's officers by the hand of the Levites, and when they saw that there was much money, the king's scribe and the chief priest's officer came and emptied the chest, and took it, and carried it to its place again.  Thus they did day by day, and gathered money in abundance. ^11

The king and [[people/Jehoiada_2|Jehoiada]] gave it to such as did the work of the service of the house of Yahweh; and they hired masons and carpenters to restore the house of Yahweh, and also such as worked iron and brass to repair the house of Yahweh. ^12

So the workmen worked, and the work of repairing went forward in their hands, and they set up the house of [[people/YHVH|God]] in its state, and strengthened it. ^13

When they had made an end, they brought the rest of the money before the king and [[people/Jehoiada_2|Jehoiada]], of which were made vessels for the house of Yahweh, even vessels with which to minister and to offer, and spoons, and vessels of gold and silver. They offered burnt offerings in the house of Yahweh continually all the days of Jehoiada. ^14

But [[people/Jehoiada_2|Jehoiada]] grew old and was full of days, and he died; one hundred thirty years old was he when he died. ^15

They buried him in the city of [[people/David|David]] among the kings, because he had done good in Israel, and toward [[people/YHVH|God]] and his house. ^16

Now after the death of [[people/Jehoiada_2|Jehoiada]] came the princes of Judah, and made obeisance to the king.  Then the king listened to them. ^17

They forsook the house of Yahweh, the God of their fathers, and served the Asherim and the idols:  and wrath came on Judah and Jerusalem for this their guiltiness. ^18

Yet he sent prophets to them, to bring them again to Yahweh; and they testified against them:  but they would not give ear. ^19

The Spirit of [[people/YHVH|God]] came on [[people/Zechariah_12|Zechariah]] the son of [[people/Jehoiada_2|Jehoiada]] the priest; and he stood above the people, and said to them, Thus says God, Why disobey you the commandments of Yahweh, so that you can't prosper? because you have forsaken Yahweh, he has also forsaken you. ^20

They conspired against him, and stoned him with stones at the commandment of the king in the court of the house of Yahweh. ^21

Thus [[people/Joash_3|Joash]] the king didn't remember the kindness which [[people/Jehoiada_2|Jehoiada]] his father had done to him, but killed his son. When he died, he said, Yahweh look on it, and require it. ^22

It happened at the end of the year, that the army of the Syrians came up against him:  and they came to Judah and Jerusalem, and destroyed all the princes of the people from among the people, and sent all the spoil of them to the king of Damascus. ^23

For the army of the Syrians came with a small company of men; and Yahweh delivered a very great army into their hand, because they had forsaken Yahweh, the God of their fathers. So they executed judgment on [[people/Joash_3|Joash]]. ^24

When they were departed for him (for they left him very sick), his own servants conspired against him for the blood of the sons of [[people/Jehoiada_2|Jehoiada]] the priest, and killed him on his bed, and he died; and they buried him in the city of [[people/David|David]], but they didn't bury him in the tombs of the kings. ^25

These are those who conspired against him:  [[people/Jozacar|Zabad]] the son of [[people/Shimeath|Shimeath]] the Ammonitess, and [[people/Jehozabad|Jehozabad]] the son of [[people/Shomer|Shimrith]] the Moabitess. ^26

Now concerning his sons, and the greatness of the burdens [laid] on him, and the rebuilding of the house of [[people/YHVH|God]], behold, they are written in the commentary of the book of the kings. [[people/Amaziah|Amaziah]] his son reigned in his place. ^27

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