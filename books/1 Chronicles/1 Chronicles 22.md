---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 22
verses: 19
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
## Chapter 22
Then [[people/David|David]] said, This is the house of Yahweh God, and this is the altar of burnt offering for Israel. ^1

[[people/David|David]] commanded to gather together the foreigners who were in the land of Israel; and he set masons to hew worked stones to build the house of [[people/YHVH|God]]. ^2

[[people/David|David]] prepared iron in abundance for the nails for the doors of the gates, and for the couplings; and brass in abundance without weight; ^3

and cedar trees without number:  for the Sidonians and they of Tyre brought cedar trees in abundance to [[people/David|David]]. ^4

[[people/David|David]] said, [[people/Solomon|Solomon]] my son is young and tender, and the house that is to be built for Yahweh must be exceedingly magnificent, of fame and of glory throughout all countries: I will therefore make preparation for it.  So David prepared abundantly before his death. ^5

Then he called for [[people/Solomon|Solomon]] his son, and charged him to build a house for Yahweh, the God of Israel. ^6

[[people/David|David]] said to [[people/Solomon|Solomon]] his son, As for me, it was in my heart to build a house to the name of Yahweh my God. ^7

But the word of Yahweh came to me, saying, You have shed blood abundantly, and have made great wars:  you shall not build a house to my name, because you have shed much blood on the earth in my sight. ^8

Behold, a son shall be born to you, who shall be a man of rest; and I will give him rest from all his enemies round about; for his name shall be [[people/Solomon|Solomon]], and I will give peace and quietness to Israel in his days: ^9

he shall build a house for my name; and he shall be my son, and I will be his father; and I will establish the throne of his kingdom over Israel for ever. ^10

Now, my son, Yahweh be with you; and prosper you, and build the house of Yahweh your God, as he has spoken concerning you. ^11

May Yahweh give you discretion and understanding, and put you in charge of Israel; that so you may keep the law of Yahweh your God. ^12

Then shall you prosper, if you observe to do the statutes and the ordinances which Yahweh gave [[people/Moses|Moses]] concerning Israel. Be strong, and of good courage.  Don't be afraid, neither be dismayed. ^13

Now, behold, in my affliction I have prepared for the house of Yahweh one hundred thousand talents of gold, and one thousand thousand talents of silver, and of brass and iron without weight; for it is in abundance:  timber also and stone have I prepared; and you may add to them. ^14

There are also workmen with you in abundance, cutters and workers of stone and timber, and all kinds of men who are skillful in every kind of work: ^15

of the gold, the silver, and the brass, and the iron, there is no number.  Arise and be doing, and Yahweh be with you. ^16

[[people/David|David]] also commanded all the princes of Israel to help [[people/Solomon|Solomon]] his son, [saying], ^17

Isn't Yahweh your God with you?  Hasn't he given you rest on every side? for he has delivered the inhabitants of the land into my hand; and the land is subdued before Yahweh, and before his people. ^18

Now set your heart and your soul to seek after Yahweh your [[people/YHVH|God]]; arise therefore, and build the sanctuary of Yahweh God, to bring the ark of the covenant of Yahweh, and the holy vessels of God, into the house that is to be built to the name of Yahweh. ^19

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