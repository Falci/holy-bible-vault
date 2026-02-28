---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 10
verses: 29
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
## Chapter 10
When the queen of Sheba heard of the fame of [[people/Solomon|Solomon]] concerning the name of Yahweh, she came to prove him with hard questions. ^1

She came to Jerusalem with a very great train, with camels that bore spices, and very much gold, and precious stones; and when she was come to [[people/Solomon|Solomon]], she talked with him of all that was in her heart. ^2

[[people/Solomon|Solomon]] told her all her questions:  there was not anything hidden from the king which he didn't tell her. ^3

When the queen of Sheba had seen all the wisdom of [[people/Solomon|Solomon]], and the house that he had built, ^4

and the food of his table, and the sitting of his servants, and the attendance of his ministers, and their clothing, and his cup bearers, and his ascent by which he went up to the house of Yahweh; there was no more spirit in her. ^5

She said to the king, It was a true report that I heard in my own land of your acts, and of your wisdom. ^6

However I didn't believe the words, until I came, and my eyes had seen it:  and behold, the half was not told me; your wisdom and prosperity exceed the fame which I heard. ^7

Happy are your men, happy are these your servants, who stand continually before you, [and] who hear your wisdom. ^8

Blessed be Yahweh your God, who delighted in you, to set you on the throne of Israel:  because Yahweh loved Israel forever, therefore made he you king, to do justice and righteousness. ^9

She gave the king one hundred twenty talents of gold, and of spices very great store, and precious stones: there came no more such abundance of spices as these which the queen of Sheba gave to king Solomon. ^10

The navy also of [[people/Hiram|Hiram]], that brought gold from Ophir, brought in from Ophir great plenty of almug trees and precious stones. ^11

The king made of the almug trees pillars for the house of Yahweh, and for the king's house, harps also and stringed instruments for the singers:  there came no such almug trees, nor were seen, to this day. ^12

[[people/Solomon|King Solomon]] gave to the queen of Sheba all her desire, whatever she asked, besides that which Solomon gave her of his royal bounty.  So she turned, and went to her own land, she and her servants. ^13

Now the weight of gold that came to [[people/Solomon|Solomon]] in one year was six hundred sixty-six talents of gold, ^14

besides [that which] the traders [brought], and the traffic of the merchants, and of all the kings of the mixed people, and of the governors of the country. ^15

[[people/Solomon|King Solomon]] made two hundred bucklers of beaten gold; six hundred [shekels] of gold went to one buckler. ^16

[he made] three hundred shields of beaten gold; three minas of gold went to one shield:  and the king put them in the house of the forest of Lebanon. ^17

Moreover the king made a great throne of ivory, and overlaid it with the finest gold. ^18

There were six steps to the throne, and the top of the throne was round behind; and there were stays on either side by the place of the seat, and two lions standing beside the stays. ^19

Twelve lions stood there on the one side and on the other on the six steps:  there was nothing like it made in any kingdom. ^20

All king [[people/Solomon|Solomon]]'s drinking vessels were of gold, and all the vessels of the house of the forest of Lebanon were of pure gold: none were of silver; it was nothing accounted of in the days of Solomon. ^21

For the king had at sea a navy of Tarshish with the navy of [[people/Hiram|Hiram]]: once every three years came the navy of Tarshish, bringing gold, and silver, ivory, and apes, and peacocks. ^22

So king Solomon exceeded all the kings of the earth in riches and in wisdom. ^23

All the earth sought the presence of [[people/Solomon|Solomon]], to hear his wisdom, which [[people/YHVH|God]] had put in his heart. ^24

They brought every man his tribute, vessels of silver, and vessels of gold, and clothing, and armor, and spices, horses, and mules, a rate year by year. ^25

[[people/Solomon|Solomon]] gathered together chariots and horsemen: and he had a thousand and four hundred chariots, and twelve thousand horsemen, that he bestowed in the chariot cities, and with the king at Jerusalem. ^26

The king made silver to be in Jerusalem as stones, and cedars made he to be as the sycamore trees that are in the lowland, for abundance. ^27

The horses which [[people/Solomon|Solomon]] had were brought out of Egypt; and the king's merchants received them in droves, each drove at a price. ^28

A chariot came up and went out of Egypt for six hundred [shekels] of silver, and a horse for one hundred fifty; and so for all the kings of the Hittites, and for the kings of Syria, did they bring them out by their means. ^29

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