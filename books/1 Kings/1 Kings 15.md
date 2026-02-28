---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 15
verses: 34
---
# 1 Kings 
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
Now in the eighteenth year of king Jeroboam the son of [[people/Nebat|Nebat]] began [[people/Abijam|Abijam]] to reign over Judah. ^1

Three years reigned he in Jerusalem:  and his mother's name was [[people/Maacah_3|Maacah]] the daughter of [[people/Abishalom|Abishalom]]. ^2

He walked in all the sins of his father, which he had done before him; and his heart was not perfect with Yahweh his God, as the heart of [[people/David|David]] his father. ^3

Nevertheless for [[people/David|David]]'s sake did Yahweh his God give him a lamp in Jerusalem, to set up his son after him, and to establish Jerusalem; ^4

because [[people/David|David]] did that which was right in the eyes of Yahweh, and didn't turn aside from anything that he commanded him all the days of his life, except only in the matter of [[people/Uriah|Uriah]] the Hittite. ^5

Now there was war between [[people/Rehoboam|Rehoboam]] and [[people/Jeroboam|Jeroboam]] all the days of his life. ^6

The rest of the acts of [[people/Abijam|Abijam]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah?  There was war between Abijam and [[people/Jeroboam|Jeroboam]]. ^7

[[people/Abijam|Abijam]] slept with his fathers; and they buried him in the city of [[people/David|David]]:  and [[people/Asa|Asa]] his son reigned in his place. ^8

In the twentieth year of [[people/Jeroboam|Jeroboam]] king of Israel began [[people/Asa|Asa]] to reign over Judah. ^9

Forty-one years reigned he in Jerusalem:  and his mother's name was [[people/Maacah_3|Maacah]] the daughter of [[people/Abishalom|Abishalom]]. ^10

[[people/Asa|Asa]] did that which was right in the eyes of Yahweh, as did [[people/David|David]] his father. ^11

He put away the sodomites out of the land, and removed all the idols that his fathers had made. ^12

Also [[people/Maacah_3|Maacah]] his mother he removed from being queen, because she had made an abominable image for an Asherah; and [[people/Asa|Asa]] cut down her image, and burnt it at the brook Kidron. ^13

But the high places were not taken away:  nevertheless the heart of [[people/Asa|Asa]] was perfect with Yahweh all his days. ^14

He brought into the house of Yahweh the things that his father had dedicated, and the things that himself had dedicated, silver, and gold, and vessels. ^15

There was war between [[people/Asa|Asa]] and [[people/Baasha|Baasha]] king of Israel all their days. ^16

[[people/Baasha|Baasha]] king of Israel went up against Judah, and built Ramah, that he might not allow anyone to go out or come in to [[people/Asa|Asa]] king of Judah. ^17

Then [[people/Asa|Asa]] took all the silver and the gold that were left in the treasures of the house of Yahweh, and the treasures of the king's house, and delivered them into the hand of his servants; and king Asa sent them to Ben Hadad, the son of [[people/Tabrimmon|Tabrimmon]], the son of [[people/Hezion|Hezion]], king of Syria, who lived at Damascus, saying, ^18

[There is] a league between me and you, between my father and your father:  behold, I have sent to you a present of silver and gold; go, break your league with [[people/Baasha|Baasha]] king of Israel, that he may depart from me. ^19

Ben Hadad listened to king Asa, and sent the captains of his armies against the cities of Israel, and struck Ijon, and Dan, and Abel Beth Maacah, and all Chinneroth, with all the land of Naphtali. ^20

It happened, when [[people/Baasha|Baasha]] heard of it, that he left off building Ramah, and lived in Tirzah. ^21

Then king Asa made a proclamation to all Judah; none was exempted: and they carried away the stones of Ramah, and the timber of it, with which [[people/Baasha|Baasha]] had built; and king Asa built therewith Geba of Benjamin, and Mizpah. ^22

Now the rest of all the acts of [[people/Asa|Asa]], and all his might, and all that he did, and the cities which he built, aren't they written in the book of the chronicles of the kings of Judah?  But in the time of his old age he was diseased in his feet. ^23

[[people/Asa|Asa]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]] his father; and [[people/Jehoshaphat_3|Jehoshaphat]] his son reigned in his place. ^24

[[people/Nadab_2|Nadab]] the son of [[people/Jeroboam|Jeroboam]] began to reign over Israel in the second year of [[people/Asa|Asa]] king of Judah; and he reigned over Israel two years. ^25

He did that which was evil in the sight of Yahweh, and walked in the way of his father, and in his sin with which he made Israel to sin. ^26

[[people/Baasha|Baasha]] the son of [[people/Ahijah_3|Ahijah]], of the house of [[people/Issachar|Issachar]], conspired against him; and Baasha struck him at Gibbethon, which belonged to the Philistines; for [[people/Nadab_2|Nadab]] and all Israel were laying siege to Gibbethon. ^27

Even in the third year of [[people/Asa|Asa]] king of Judah did [[people/Baasha|Baasha]] kill him, and reigned in his place. ^28

It happened that, as soon as he was king, he struck all the house of [[people/Jeroboam|Jeroboam]]:  he didn't leave to Jeroboam any who breathed, until he had destroyed him; according to the saying of Yahweh, which he spoke by his servant [[people/Ahijah|Ahijah]] [[people/Ahijah|the Shilonite]]; ^29

for the sins of [[people/Jeroboam|Jeroboam]] which he sinned, and with which he made Israel to sin, because of his provocation with which he provoked Yahweh, the God of Israel, to anger. ^30

Now the rest of the acts of [[people/Nadab_2|Nadab]], and all that he did, aren't they written in the book of the chronicles of the kings of Israel? ^31

There was war between [[people/Asa|Asa]] and [[people/Baasha|Baasha]] king of Israel all their days. ^32

In the third year of [[people/Asa|Asa]] king of Judah began [[people/Baasha|Baasha]] the son of [[people/Ahijah|Ahijah]] to reign over all Israel in Tirzah, [and reigned] twenty-four years. ^33

He did that which was evil in the sight of Yahweh, and walked in the way of [[people/Jeroboam|Jeroboam]], and in his sin with which he made Israel to sin. ^34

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