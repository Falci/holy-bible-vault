---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 21
verses: 30
---
# 1 Chronicles 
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
## Chapter 21
[[people/Satan|Satan]] stood up against Israel, and moved David to number Israel. ^1

[[people/David|David]] said to [[people/Joab|Joab]] and to the princes of the people, Go, number Israel from Beersheba even to Dan; and bring me word, that I may know the sum of them. ^2

[[people/Joab|Joab]] said, Yahweh make his people a hundred times as many as they are:  but, my lord the king, aren't they all my lord's servants?  Why does my lord require this thing? Why will he be a cause of guilt to Israel? ^3

Nevertheless the king's word prevailed against [[people/Joab|Joab]]. Therefore Joab departed, and went throughout all Israel, and came to Jerusalem. ^4

[[people/Joab|Joab]] gave up the sum of the numbering of the people to [[people/David|David]]. All those of Israel were one million one hundred thousand men who drew sword:  and in Judah were four hundred seventy thousand men who drew sword. ^5

But he didn't count Levi and Benjamin among them; for the king's word was abominable to [[people/Joab|Joab]]. ^6

[[people/YHVH|God]] was displeased with this thing; therefore he struck Israel. ^7

[[people/David|David]] said to [[people/YHVH|God]], I have sinned greatly, in that I have done this thing:  but now, put away, I beg you, the iniquity of your servant; for I have done very foolishly. ^8

Yahweh spoke to [[people/Gad_2|Gad]], [[people/David|David]]'s seer, saying, ^9

Go and speak to [[people/David|David]], saying, Thus says Yahweh, I offer you three things:  choose you one of them, that I may do it to you. ^10

So [[people/Gad_2|Gad]] came to [[people/David|David]], and said to him, Thus says Yahweh, Take which you will: ^11

either three years of famine; or three months to be consumed before your foes, while the sword of your enemies overtakes you; or else three days the sword of Yahweh, even pestilence in the land, and the angel of Yahweh destroying throughout all the borders of Israel.  Now therefore consider what answer I shall return to him who sent me. ^12

[[people/David|David]] said to [[people/Gad_2|Gad]], I am in a great strait:  let me fall, I pray, into the hand of Yahweh; for very great are his mercies: and let me not fall into the hand of man. ^13

So Yahweh sent a pestilence on Israel; and there fell of Israel seventy thousand men. ^14

[[people/YHVH|God]] sent an angel to Jerusalem to destroy it:  and as he was about to destroy, Yahweh saw, and he repented him of the evil, and said to the destroying angel, It is enough; now stay your hand. The angel of Yahweh was standing by the threshing floor of [[people/Araunah|Ornan]] the Jebusite. ^15

[[people/David|David]] lifted up his eyes, and saw the angel of Yahweh standing between earth and the sky, having a drawn sword in his hand stretched out over Jerusalem.  Then David and the elders, clothed in sackcloth, fell on their faces. ^16

[[people/David|David]] said to [[people/YHVH|God]], Isn't it I who commanded the people to be numbered?  It is even I who have sinned and done very wickedly; but these sheep, what have they done? Please let your hand, O Yahweh my God, be against me, and against my father's house; but not against your people, that they should be plagued. ^17

Then the angel of Yahweh commanded [[people/Gad_2|Gad]] to tell [[people/David|David]], that David should go up, and raise an altar to Yahweh in the threshing floor of [[people/Araunah|Ornan]] the Jebusite. ^18

[[people/David|David]] went up at the saying of [[people/Gad_2|Gad]], which he spoke in the name of Yahweh. ^19

[[people/Araunah|Ornan]] turned back, and saw the angel; and his four sons who were with him hid themselves.  Now Ornan was threshing wheat. ^20

As [[people/David|David]] came to [[people/Araunah|Ornan]], Ornan looked and saw David, and went out of the threshing floor, and bowed himself to David with his face to the ground. ^21

Then [[people/David|David]] said to [[people/Araunah|Ornan]], Give me the place of this threshing floor, that I may build thereon an altar to Yahweh: for the full price shall you give it me, that the plague may be stayed from the people. ^22

[[people/Araunah|Ornan]] said to [[people/David|David]], Take it to you, and let my lord the king do that which is good in his eyes:  behold, I give [you] the oxen for burnt offerings, and the threshing instruments for wood, and the wheat for the meal offering; I give it all. ^23

[[people/David|King David]] said to [[people/Araunah|Ornan]], No; but I will most certainly buy it for the full price:  for I will not take that which is yours for Yahweh, nor offer a burnt offering without cost. ^24

So [[people/David|David]] gave to [[people/Araunah|Ornan]] for the place six hundred shekels of gold by weight. ^25

[[people/David|David]] built there an altar to Yahweh, and offered burnt offerings and peace offerings, and called on Yahweh; and he answered him from the sky by fire on the altar of burnt offering. ^26

Yahweh commanded the angel; and he put up his sword again into the sheath of it. ^27

At that time, when [[people/David|David]] saw that Yahweh had answered him in the threshing floor of [[people/Araunah|Ornan]] the Jebusite, then he sacrificed there. ^28

For the tent of Yahweh, which [[people/Moses|Moses]] made in the wilderness, and the altar of burnt offering, were at that time in the high place at Gibeon. ^29

But [[people/David|David]] couldn't go before it to inquire of [[people/YHVH|God]]; for he was afraid because of the sword of the angel of Yahweh. ^30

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