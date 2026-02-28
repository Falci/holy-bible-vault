---
type: chapter
book: Zephaniah 
book_id: 36 
chapter: 1
verses: 18
---
# Zephaniah 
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
## Chapter 1
The word of Yahweh which came to [[people/Zephaniah_3|Zephaniah]], the son of [[people/Cushi_2|Cushi]], the son of [[people/Gedaliah_5|Gedaliah]], the son of [[people/Amariah_8|Amariah]], the son of [[people/Hezekiah_3|Hezekiah]], in the days of [[people/Josiah|Josiah]], the son of [[people/Amon_2|Amon]], king of Judah. ^1

I will utterly sweep away everything off of the surface of the earth, says Yahweh. ^2

I will sweep away man and animal.  I will sweep away the birds of the sky, the fish of the sea, and the heaps of rubble with the wicked.  I will cut off man from the surface of the earth, says Yahweh. ^3

I will stretch out my hand against Judah, and against all the inhabitants of Jerusalem.  I will cut off the remnant of Baal from this place:  the name of the idolatrous and pagan priests, ^4

those who worship the army of the sky on the housetops, those who worship and swear by Yahweh and also swear by Malcam, ^5

those who have turned back from following Yahweh, and those who haven't sought Yahweh nor inquired after him. ^6

Be silent at the presence of the Lord Yahweh, for the day of Yahweh is at hand.  For Yahweh has prepared a sacrifice. He has consecrated his guests. ^7

It will happen in the day of Yahweh's sacrifice, that I will punish the princes, the king's sons, and all those who are clothed with foreign clothing. ^8

In that day, I will punish all those who leap over the threshold, who fill their master's house with violence and deceit. ^9

In that day, says Yahweh, there will be the noise of a cry from the fish gate, a wailing from the second quarter, and a great crashing from the hills. ^10

Wail, you inhabitants of Maktesh, for all the people of Canaan are undone!  All those who were loaded with silver are cut off. ^11

It will happen at that time, that I will search Jerusalem with lamps, and I will punish the men who are settled on their dregs, who say in their heart, "Yahweh will not do good, neither will he do evil." ^12

Their wealth will become a spoil, and their houses a desolation. Yes, they will build houses, but won't inhabit them. They will plant vineyards, but won't drink their wine. ^13

The great day of Yahweh is near.  It is near, and hurries greatly, the voice of the day of Yahweh. The mighty man cries there bitterly. ^14

That day is a day of wrath, a day of distress and anguish, a day of trouble and ruin, a day of darkness and gloom, a day of clouds and blackness, ^15

a day of the trumpet and alarm, against the fortified cities, and against the high battlements. ^16

I will bring distress on men, that they will walk like blind men, because they have sinned against Yahweh, and their blood will be poured out like dust, and their flesh like dung. ^17

Neither their silver nor their gold will be able to deliver them in the day of Yahweh's wrath, but the whole land will be devoured by the fire of his jealousy; for he will make an end, yes, a terrible end, of all those who dwell in the land. ^18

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