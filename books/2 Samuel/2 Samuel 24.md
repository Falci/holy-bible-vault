---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 24
verses: 25
---
# 2 Samuel 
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
Again the anger of Yahweh was kindled against Israel, and he moved [[people/David|David]] against them, saying, Go, number Israel and Judah. ^1

The king said to [[people/Joab|Joab]] the captain of the army, who was with him, Go now back and forth through all the tribes of Israel, from Dan even to Beersheba, and number you the people, that I may know the sum of the people. ^2

[[people/Joab|Joab]] said to the king, Now Yahweh your God add to the people, however many they may be, one hundred times; and may the eyes of my lord the king see it:  but why does my lord the king delight in this thing? ^3

Notwithstanding, the king's word prevailed against [[people/Joab|Joab]], and against the captains of the army.  Joab and the captains of the army went out from the presence of the king, to number the people of Israel. ^4

They passed over the Jordan, and encamped in Aroer, on the right side of the city that is in the middle of the valley of Gad, and to Jazer: ^5

then they came to Gilead, and to the land of Tahtim Hodshi; and they came to Dan Jaan, and round about to Sidon, ^6

and came to the stronghold of Tyre, and to all the cities of the Hivites, and of the Canaanites; and they went out to the south of Judah, at Beersheba. ^7

So when they had gone back and forth through all the land, they came to Jerusalem at the end of nine months and twenty days. ^8

[[people/Joab|Joab]] gave up the sum of the numbering of the people to the king: and there were in Israel eight hundred thousand valiant men who drew the sword; and the men of Judah were five hundred thousand men. ^9

[[people/David|David]]'s heart struck him after that he had numbered the people. David said to Yahweh, I have sinned greatly in that which I have done:  but now, Yahweh, put away, I beg you, the iniquity of your servant; for I have done very foolishly. ^10

When [[people/David|David]] rose up in the morning, the word of Yahweh came to the prophet [[people/Gad_2|Gad]], David's seer, saying, ^11

Go and speak to [[people/David|David]], Thus says Yahweh, I offer you three things: choose you one of them, that I may do it to you. ^12

So [[people/Gad_2|Gad]] came to [[people/David|David]], and told him, and said to him, Shall seven years of famine come to you in your land? or will you flee three months before your foes while they pursue you? or shall there be three days' pestilence in your land? now advise you, and consider what answer I shall return to him who sent me. ^13

[[people/David|David]] said to [[people/Gad_2|Gad]], I am in a great strait:  let us fall now into the hand of Yahweh; for his mercies are great; and let me not fall into the hand of man. ^14

So Yahweh sent a pestilence on Israel from the morning even to the time appointed; and there died of the people from Dan even to Beersheba seventy thousand men. ^15

When the angel stretched out his hand toward Jerusalem to destroy it, Yahweh repented him of the evil, and said to the angel who destroyed the people, It is enough; now stay your hand.  The angel of Yahweh was by the threshing floor of [[people/Araunah|Araunah]] the Jebusite. ^16

[[people/David|David]] spoke to Yahweh when he saw the angel who struck the people, and said, Behold, I have sinned, and I have done perversely; but these sheep, what have they done?  Please let your hand be against me, and against my father's house. ^17

[[people/Gad_2|Gad]] came that day to [[people/David|David]], and said to him, Go up, rear an altar to Yahweh in the threshing floor of [[people/Araunah|Araunah]] the Jebusite. ^18

[[people/David|David]] went up according to the saying of [[people/Gad_2|Gad]], as Yahweh commanded. ^19

[[people/Araunah|Araunah]] looked forth, and saw the king and his servants coming on toward him:  and Araunah went out, and bowed himself before the king with his face to the ground. ^20

[[people/Araunah|Araunah]] said, Why is my lord the king come to his servant? [[people/David|David]] said, To buy the threshing floor of you, to build an altar to Yahweh, that the plague may be stayed from the people. ^21

[[people/Araunah|Araunah]] said to [[people/David|David]], Let my lord the king take and offer up what seems good to him:  behold, the oxen for the burnt offering, and the threshing instruments and the yokes of the oxen for the wood: ^22

all this, king, does [[people/Araunah|Araunah]] give to the king.  Araunah said to the king, Yahweh your God accept you. ^23

The king said to [[people/Araunah|Araunah]], No; but I will most certainly buy it of you at a price.  Neither will I offer burnt offerings to Yahweh my God which cost me nothing. So [[people/David|David]] bought the threshing floor and the oxen for fifty shekels of silver. ^24

[[people/David|David]] built there an altar to Yahweh, and offered burnt offerings and peace offerings.  So Yahweh was entreated for the land, and the plague was stayed from Israel. ^25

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