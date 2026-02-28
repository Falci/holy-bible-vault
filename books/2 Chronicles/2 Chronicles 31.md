---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 31
verses: 21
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
## Chapter 31
Now when all this was finished, all [[people/Jacob|Israel]] who were present went out to the cities of Judah, and broke in pieces the pillars, and hewed down the Asherim, and broke down the high places and the altars out of all Judah and Benjamin, in Ephraim also and Manasseh, until they had destroyed them all. Then all the children of Israel returned, every man to his possession, into their own cities. ^1

[[people/Hezekiah|Hezekiah]] appointed the divisions of the priests and the Levites after their divisions, every man according to his service, both the priests and the Levites, for burnt offerings and for peace offerings, to minister, and to give thanks, and to praise in the gates of the camp of Yahweh. ^2

[He appointed] also the king's portion of his substance for the burnt offerings, [to wit], for the morning and evening burnt offerings, and the burnt offerings for the Sabbaths, and for the new moons, and for the set feasts, as it is written in the law of Yahweh. ^3

Moreover he commanded the people who lived in Jerusalem to give the portion of the priests and the Levites, that they might give themselves to the law of Yahweh. ^4

As soon as the commandment came abroad, the children of [[people/Jacob|Israel]] gave in abundance the first fruits of grain, new wine, and oil, and honey, and of all the increase of the field; and the tithe of all things brought they in abundantly. ^5

The children of [[people/Jacob|Israel]] and Judah, who lived in the cities of Judah, they also brought in the tithe of oxen and sheep, and the tithe of dedicated things which were consecrated to Yahweh their God, and laid them by heaps. ^6

In the third month they began to lay the foundation of the heaps, and finished them in the seventh month. ^7

When [[people/Hezekiah|Hezekiah]] and the princes came and saw the heaps, they blessed Yahweh, and his people Israel. ^8

Then [[people/Hezekiah|Hezekiah]] questioned the priests and the Levites concerning the heaps. ^9

[[people/Azariah_15|Azariah]] the chief priest, of the house of [[people/Zadok|Zadok]], answered him and said, Since [the people] began to bring the offerings into the house of Yahweh, we have eaten and had enough, and have left plenty:  for Yahweh has blessed his people; and that which is left is this great store. ^10

Then [[people/Hezekiah|Hezekiah]] commanded to prepare chambers in the house of Yahweh; and they prepared them. ^11

They brought in the offerings and the tithes and the dedicated things faithfully:  and over them [[people/Conaniah|Conaniah]] the Levite was ruler, and [[people/Shimei_13|Shimei]] his brother was second. ^12

[[people/Jehiel_4|Jehiel]], and [[people/Azaziah_3|Azaziah]], and [[people/Nahath_2|Nahath]], and [[people/Asahel_3|Asahel]], and [[people/Jerimoth_5|Jerimoth]], and [[people/Jozabad_4|Jozabad]], and [[people/Eliel_8|Eliel]], and [[people/Ismachiah|Ismachiah]], and [[people/Mahath_2|Mahath]], and [[people/Benaiah_6|Benaiah]], were overseers under the hand of [[people/Conaniah|Conaniah]] and [[people/Shimei_13|Shimei]] his brother, by the appointment of Hezekiah the king, and [[people/Azariah_7|Azariah]] the ruler of the house of [[people/YHVH|God]]. ^13

[[people/Kore_2|Kore]] the son of [[people/Imnah_2|Imnah]] the Levite, the porter at the east [gate], was over the freewill offerings of [[people/YHVH|God]], to distribute the offerings of Yahweh, and the most holy things. ^14

Under him were [[people/Eden|Eden]], and [[people/Miniamin|Miniamin]], and [[people/Jeshua_2|Jeshua]], and [[people/Shemaiah_12|Shemaiah]], [[people/Amariah_4|Amariah]], and [[people/Shecaniah_3|Shecaniah]], in the cities of the priests, in their office of trust, to give to their brothers by divisions, as well to the great as to the small: ^15

besides those who were reckoned by genealogy of males, from three years old and upward, even everyone who entered into the house of Yahweh, as the duty of every day required, for their service in their offices according to their divisions; ^16

and those who were reckoned by genealogy of the priests by their fathers' houses, and the Levites from twenty years old and upward, in their offices by their divisions; ^17

and those who were reckoned by genealogy of all their little ones, their wives, and their sons, and their daughters, through all the congregation:  for in their office of trust they sanctified themselves in holiness. ^18

Also for the sons of [[people/Aaron|Aaron]] the priests, who were in the fields of the suburbs of their cities, in every city, there were men who were mentioned by name, to give portions to all the males among the priests, and to all who were reckoned by genealogy among the Levites. ^19

Thus did [[people/Hezekiah|Hezekiah]] throughout all Judah; and he worked that which was good and right and faithful before Yahweh his God. ^20

In every work that he began in the service of the house of [[people/YHVH|God]], and in the law, and in the commandments, to seek his God, he did it with all his heart, and prospered. ^21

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