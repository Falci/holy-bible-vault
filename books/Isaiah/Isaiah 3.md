---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 3
verses: 26
---
# Isaiah 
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
For, behold, the Lord, Yahweh of Armies, takes away from Jerusalem and from Judah supply and support, the whole supply of bread, and the whole supply of water; ^1

the mighty man, the man of war, the judge, the prophet, the diviner, the elder, ^2

the captain of fifty, the honorable man, the counselor, the skilled craftsman, and the clever enchanter. ^3

I will give boys to be their princes, and children shall rule over them. ^4

The people will be oppressed, everyone by another, and everyone by his neighbor.  The child will behave himself proudly against the old man, and the base against the honorable. ^5

Indeed a man shall take hold of his brother in the house of his father, saying, "You have clothing, you be our ruler, and let this ruin be under your hand." ^6

In that day he will cry out, saying, I will not be a healer; for in my house is neither bread nor clothing. You shall not make me ruler of the people. ^7

For Jerusalem is ruined, and Judah is fallen; because their tongue and their doings are against Yahweh, to provoke the eyes of his glory. ^8

The look of their faces testify against them.  They parade their sin like Sodom.  They don't hide it.  Woe to their soul! For they have brought disaster upon themselves. ^9

Tell the righteous "Good!"  For they shall eat the fruit of their deeds. ^10

Woe to the wicked!  Disaster is upon them; for the deeds of his hands will be paid back to him. ^11

As for my people, children are their oppressors, and women rule over them.  My people, those who lead you cause you to err, and destroy the way of your paths. ^12

Yahweh stands up to contend, and stands to judge the peoples. ^13

Yahweh will enter into judgment with the elders of his people, and their leaders:  "It is you who have eaten up the vineyard. The spoil of the poor is in your houses. ^14

What do you mean that you crush my people, and grind the face of the poor?" says the Lord, Yahweh of Armies. ^15

Moreover Yahweh said, "Because the daughters of Zion are haughty, and walk with outstretched necks and flirting eyes, walking to trip as they go, jingling ornaments on their feet; ^16

therefore the [[people/YHVH|Lord]] brings sores on the crown of the head of the women of Zion, and Yahweh will make their scalps bald." ^17

In that day the [[people/YHVH|Lord]] will take away the beauty of their anklets, the headbands, the crescent necklaces, ^18

the earrings, the bracelets, the veils, ^19

the headdresses, the ankle chains, the sashes, the perfume bottles, the charms, ^20

the signet rings, the nose rings, ^21

the fine robes, the capes, the cloaks, the purses, ^22

the hand mirrors, the fine linen garments, the tiaras, and the shawls. ^23

It shall happen that instead of sweet spices, there shall be rottenness; instead of a belt, a rope; instead of well set hair, baldness; instead of a robe, a girding of sackcloth; and branding instead of beauty. ^24

Your men shall fall by the sword, and your mighty in the war. ^25

Her gates shall lament and mourn; and she shall be desolate and sit on the ground. ^26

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