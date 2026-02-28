---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 30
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
## Chapter 30
[[people/Hezekiah|Hezekiah]] sent to all Israel and Judah, and wrote letters also to Ephraim and Manasseh, that they should come to the house of Yahweh at Jerusalem, to keep the Passover to Yahweh, the God of Israel. ^1

For the king had taken counsel, and his princes, and all the assembly in Jerusalem, to keep the Passover in the second month. ^2

For they could not keep it at that time, because the priests had not sanctified themselves in sufficient number, neither had the people gathered themselves together to Jerusalem. ^3

The thing was right in the eyes of the king and of all the assembly. ^4

So they established a decree to make proclamation throughout all Israel, from Beersheba even to Dan, that they should come to keep the Passover to Yahweh, the God of Israel, at Jerusalem: for they had not kept it in great numbers in such sort as it is written. ^5

So the posts went with the letters from the king and his princes throughout all [[people/Jacob|Israel]] and Judah, and according to the commandment of the king, saying, You children of Israel, turn again to Yahweh, the [[people/YHVH|God of Abraham, Isaac, and Israel]], that he may return to the remnant that have escaped of you out of the hand of the kings of Assyria. ^6

Don't be you like your fathers, and like your brothers, who trespassed against Yahweh, the God of their fathers, so that he gave them up to desolation, as you see. ^7

Now don't you be stiff-necked, as your fathers were; but yield yourselves to Yahweh, and enter into his sanctuary, which he has sanctified forever, and serve Yahweh your God, that his fierce anger may turn away from you. ^8

For if you turn again to Yahweh, your brothers and your children shall find compassion before those who led them captive, and shall come again into this land:  for Yahweh your God is gracious and merciful, and will not turn away his face from you, if you return to him. ^9

So the posts passed from city to city through the country of Ephraim and Manasseh, even to Zebulun:  but they ridiculed them, and mocked them. ^10

Nevertheless certain men of Asher and Manasseh and of Zebulun humbled themselves, and came to Jerusalem. ^11

Also on Judah came the hand of [[people/YHVH|God]] to give them one heart, to do the commandment of the king and of the princes by the word of Yahweh. ^12

There assembled at Jerusalem much people to keep the feast of unleavened bread in the second month, a very great assembly. ^13

They arose and took away the altars that were in Jerusalem, and all the altars for incense took they away, and cast them into the brook Kidron. ^14

Then they killed the Passover on the fourteenth [day] of the second month:  and the priests and the Levites were ashamed, and sanctified themselves, and brought burnt offerings into the house of Yahweh. ^15

They stood in their place after their order, according to the law of [[people/Moses|Moses]] the [[people/Moses|man of God]]:  the priests sprinkled the blood [which they received] of the hand of the Levites. ^16

For there were many in the assembly who had not sanctified themselves:  therefore the Levites had the charge of killing the Passovers for everyone who was not clean, to sanctify them to Yahweh. ^17

For a multitude of the people, even many of Ephraim and Manasseh, Issachar and Zebulun, had not cleansed themselves, yet did they eat the Passover otherwise than it is written. For [[people/Hezekiah|Hezekiah]] had prayed for them, saying, The good Yahweh pardon everyone ^18

who sets his heart to seek [[people/YHVH|God]], Yahweh, the God of his fathers, though not [cleansed] according to the purification of the sanctuary. ^19

Yahweh listened to [[people/Hezekiah|Hezekiah]], and healed the people. ^20

The children of [[people/Jacob|Israel]] who were present at Jerusalem kept the feast of unleavened bread seven days with great gladness; and the Levites and the priests praised Yahweh day by day, [singing] with loud instruments to Yahweh. ^21

[[people/Hezekiah|Hezekiah]] spoke comfortably to all the Levites who had good understanding [in the service] of Yahweh.  So they ate throughout the feast for the seven days, offering sacrifices of peace offerings, and making confession to Yahweh, the God of their fathers. ^22

The whole assembly took counsel to keep other seven days; and they kept [other] seven days with gladness. ^23

For [[people/Hezekiah|Hezekiah]] king of Judah did give to the assembly for offerings one thousand bulls and seven thousand sheep; and the princes gave to the assembly a thousand bulls and ten thousand sheep: and a great number of priests sanctified themselves. ^24

All the assembly of Judah, with the priests and the Levites, and all the assembly who came out of Israel, and the foreigners who came out of the land of Israel, and who lived in Judah, rejoiced. ^25

So there was great joy in Jerusalem; for since the time of [[people/Solomon|Solomon]] the son of [[people/David|David]] king of Israel there was not the like in Jerusalem. ^26

Then the priests the Levites arose and blessed the people: and their voice was heard, and their prayer came up to his holy habitation, even to heaven. ^27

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