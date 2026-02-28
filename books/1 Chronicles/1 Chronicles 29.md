---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 29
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
## Chapter 29
David the king said to all the assembly, [[people/Solomon|Solomon]] my son, whom alone [[people/YHVH|God]] has chosen, is yet young and tender, and the work is great; for the palace is not for man, but for Yahweh God. ^1

Now I have prepared with all my might for the house of my [[people/YHVH|God]] the gold for the [things of] gold, and the silver for the [things of] silver, and the brass for the [things of] brass, the iron for the [things of] iron, and wood for the [things of] wood; onyx stones, and [stones] to be set, stones for inlaid work, and of various colors, and all manner of precious stones, and marble stones in abundance. ^2

In addition, because I have set my affection on the house of my [[people/YHVH|God]], seeing that I have a treasure of my own of gold and silver, I give it to the house of my God, over and above all that I have prepared for the holy house, ^3

even three thousand talents of gold, of the gold of Ophir, and seven thousand talents of refined silver, with which to overlay the walls of the houses; ^4

of gold for the [things of] gold, and of silver for the [things of] silver, and for all manner of work [to be made] by the hands of artificers.  Who then offers willingly to consecrate himself this day to Yahweh? ^5

Then the princes of the fathers' [houses], and the princes of the tribes of Israel, and the captains of thousands and of hundreds, with the rulers over the king's work, offered willingly; ^6

and they gave for the service of the house of [[people/YHVH|God]] of gold five thousand talents and ten thousand darics, and of silver ten thousand talents, and of brass eighteen thousand talents, and of iron a hundred thousand talents. ^7

They with whom [precious] stones were found gave them to the treasure of the house of Yahweh, under the hand of [[people/Jehiel|Jehiel]] the Gershonite. ^8

Then the people rejoiced, because they offered willingly, because with a perfect heart they offered willingly to Yahweh: and David the king also rejoiced with great joy. ^9

Therefore [[people/David|David]] blessed Yahweh before all the assembly; and David said, You are blessed, Yahweh, the God of Israel our father, forever and ever. ^10

Yours, Yahweh, is the greatness, the power, the glory, the victory, and the majesty:  for all that is in the heavens and in the earth is yours.  Yours is the kingdom, Yahweh, and you are exalted as head above all. ^11

Both riches and honor come of you, and you rule over all; and in your hand is power and might; and it is in your hand to make great, and to give strength to all. ^12

Now therefore, our [[people/YHVH|God]], we thank you, and praise your glorious name. ^13

But who am I, and what is my people, that we should be able to offer so willingly as this?  For all things come of you, and of your own have we given you. ^14

For we are strangers before you, and foreigners, as all our fathers were:  our days on the earth are as a shadow, and there is no abiding. ^15

Yahweh our God, all this store that we have prepared to build you a house for your holy name comes of your hand, and is all your own. ^16

I know also, my [[people/YHVH|God]], that you try the heart, and have pleasure in uprightness.  As for me, in the uprightness of my heart I have willingly offered all these things: and now have I seen with joy your people, that are present here, offer willingly to you. ^17

Yahweh, the God of Abraham, of Isaac, and of Israel, our fathers, keep this forever in the imagination of the thoughts of the heart of your people, and prepare their heart to you; ^18

and give to [[people/Solomon|Solomon]] my son a perfect heart, to keep your commandments, your testimonies, and your statutes, and to do all these things, and to build the palace, for which I have made provision. ^19

[[people/David|David]] said to all the assembly, Now bless Yahweh your [[people/YHVH|God]]. All the assembly blessed Yahweh, the God of their fathers, and bowed down their heads and prostrated themselves before Yahweh and the king. ^20

They sacrificed sacrifices to Yahweh, and offered burnt offerings to Yahweh, on the next day after that day, even one thousand bulls, one thousand rams, and one thousand lambs, with their drink offerings, and sacrifices in abundance for all Israel, ^21

and ate and drink before Yahweh on that day with great gladness. They made [[people/Solomon|Solomon]] the son of [[people/David|David]] king the second time, and anointed him to Yahweh to be prince, and [[people/Zadok|Zadok]] to be priest. ^22

Then [[people/Solomon|Solomon]] sat on the throne of Yahweh as king instead of [[people/David|David]] his father, and prospered; and all Israel obeyed him. ^23

All the princes, the mighty men, and also all of the sons of king David submitted themselves to Solomon the king. ^24

Yahweh magnified [[people/Solomon|Solomon]] exceedingly in the sight of all Israel, and bestowed on him such royal majesty as had not been on any king before him in Israel. ^25

Now [[people/David|David]] the son of [[people/Jesse|Jesse]] reigned over all Israel. ^26

The time that he reigned over Israel was forty years; he reigned seven years in Hebron, and thirty-three [years] reigned he in Jerusalem. ^27

He died in a good old age, full of days, riches, and honor: and [[people/Solomon|Solomon]] his son reigned in his place. ^28

Now the acts of David the king, first and last, behold, they are written in the history of [[people/Samuel_2|Samuel]] the seer, and in the history of [[people/Nathan_2|Nathan]] the prophet, and in the history of [[people/Gad_2|Gad]] the seer, ^29

with all his reign and his might, and the times that went over him, and over Israel, and over all the kingdoms of the countries. ^30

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