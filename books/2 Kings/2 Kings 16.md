---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 16
verses: 20
---
# 2 Kings 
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
## Chapter 16
In the seventeenth year of [[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]] [[people/Ahaz|Ahaz]] the son of [[people/Jotham_2|Jotham]] king of Judah began to reign. ^1

Twenty years old was [[people/Ahaz|Ahaz]] when he began to reign; and he reigned sixteen years in Jerusalem:  and he didn't do that which was right in the eyes of Yahweh his God, like [[people/David|David]] his father. ^2

But he walked in the way of the kings of Israel, yes, and made his son to pass through the fire, according to the abominations of the nations, whom Yahweh cast out from before the children of Israel. ^3

He sacrificed and burnt incense in the high places, and on the hills, and under every green tree. ^4

Then [[people/Rezin|Rezin]] king of Syria and [[people/Pekah|Pekah]] son of [[people/Remaliah|Remaliah]] king of Israel came up to Jerusalem to war:  and they besieged [[people/Ahaz|Ahaz]], but could not overcome him. ^5

At that time [[people/Rezin|Rezin]] king of Syria recovered Elath to Syria, and drove the Jews from Elath; and the Syrians came to Elath, and lived there, to this day. ^6

So [[people/Ahaz|Ahaz]] sent messengers to Tiglath Pileser king of Assyria, saying, I am your servant and your son:  come up, and save me out of the hand of the king of Syria, and out of the hand of the king of Israel, who rise up against me. ^7

[[people/Ahaz|Ahaz]] took the silver and gold that was found in the house of Yahweh, and in the treasures of the king's house, and sent it for a present to the king of Assyria. ^8

The king of Assyria listened to him; and the king of Assyria went up against Damascus, and took it, and carried [the people of] it captive to Kir, and killed [[people/Rezin|Rezin]]. ^9

[[people/Ahaz|King Ahaz]] went to Damascus to meet Tiglath Pileser king of Assyria, and saw the altar that was at Damascus; and king Ahaz sent to [[people/Urijah|Urijah]] the priest the fashion of the altar, and the pattern of it, according to all the workmanship of it. ^10

[[people/Urijah|Urijah]] the priest built an altar:  according to all that king Ahaz had sent from Damascus, so did Urijah the priest make it against the coming of king Ahaz from Damascus. ^11

When the king was come from Damascus, the king saw the altar: and the king drew near to the altar, and offered thereon. ^12

He burnt his burnt offering and his meal offering, and poured his drink offering, and sprinkled the blood of his peace offerings, on the altar. ^13

The bronze altar, which was before Yahweh, he brought from the forefront of the house, from between his altar and the house of Yahweh, and put it on the north side of his altar. ^14

[[people/Ahaz|King Ahaz]] commanded [[people/Urijah|Urijah]] the priest, saying, On the great altar burn the morning burnt offering, and the evening meal offering, and the king's burnt offering, and his meal offering, with the burnt offering of all the people of the land, and their meal offering, and their drink offerings; and sprinkle on it all the blood of the burnt offering, and all the blood of the sacrifice: but the bronze altar shall be for me to inquire by. ^15

Thus did [[people/Urijah|Urijah]] the priest, according to all that king Ahaz commanded. ^16

[[people/Ahaz|King Ahaz]] cut off the panels of the bases, and removed the basin from off them, and took down the sea from off the bronze oxen that were under it, and put it on a pavement of stone. ^17

The covered way for the Sabbath that they had built in the house, and the king's entry outside, turned he to the house of Yahweh, because of the king of Assyria. ^18

Now the rest of the acts of [[people/Ahaz|Ahaz]] which he did, aren't they written in the book of the chronicles of the kings of Judah? ^19

[[people/Ahaz|Ahaz]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]]:  and [[people/Hezekiah|Hezekiah]] his son reigned in his place. ^20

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