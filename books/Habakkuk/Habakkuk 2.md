---
type: chapter
book: Habakkuk 
book_id: 35 
chapter: 2
verses: 20
---
# Habakkuk 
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
## Chapter 2
I will stand at my watch, and set myself on the ramparts, and will look out to see what he will say to me, and what I will answer concerning my complaint. ^1

Yahweh answered me, "Write the vision, and make it plain on tablets, that he may run who reads it. ^2

For the vision is yet for the appointed time, and it hurries toward the end, and won't prove false. Though it takes time, wait for it; because it will surely come. It won't delay. ^3

Behold, his soul is puffed up.  It is not upright in him, but the righteous will live by his faith. ^4

Yes, moreover, wine is treacherous.  A haughty man who doesn't stay at home, who enlarges his desire as Sheol, and he is like death, and can't be satisfied, but gathers to himself all nations, and heaps to himself all peoples. ^5

Won't all these take up a parable against him, and a taunting proverb against him, and say, 'Woe to him who increases that which is not his, and who enriches himself by extortion! How long?' ^6

Won't your debtors rise up suddenly, and wake up those who make you tremble, and you will be their victim? ^7

Because you have plundered many nations, all the remnant of the peoples will plunder you, because of men's blood, and for the violence done to the land, to the city and to all who dwell in it. ^8

Woe to him who gets an evil gain for his house, that he may set his nest on high, that he may be delivered from the hand of evil! ^9

You have devised shame to your house, by cutting off many peoples, and have sinned against your soul. ^10

For the stone will cry out of the wall, and the beam out of the woodwork will answer it. ^11

Woe to him who builds a town with blood, and establishes a city by iniquity! ^12

Behold, isn't it of Yahweh of Armies that the peoples labor for the fire, and the nations weary themselves for vanity? ^13

For the earth will be filled with the knowledge of the glory of Yahweh, as the waters cover the sea. ^14

"Woe to him who gives his neighbor drink, pouring your inflaming wine until they are drunk, so that you may gaze at their naked bodies! ^15

You are filled with shame, and not glory.  You will also drink, and be exposed!  The cup of Yahweh's right hand will come around to you, and disgrace will cover your glory. ^16

For the violence done to Lebanon will overwhelm you, and the destruction of the animals, which made them afraid; because of men's blood, and for the violence done to the land, to every city and to those who dwell in them. ^17

"What value does the engraved image have, that its maker has engraved it; the molten image, even the teacher of lies, that he who fashions its form trusts in it, to make mute idols? ^18

Woe to him who says to the wood, 'Awake!' or to the mute stone, 'Arise!'  Shall this teach?  Behold, it is overlaid with gold and silver, and there is no breath at all in the midst of it. ^19

But Yahweh is in his holy temple.  Let all the earth be silent before him!" ^20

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