---
type: chapter
book: Joshua 
book_id: 6 
chapter: 6
verses: 27
---
# Joshua 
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
## Chapter 6
Now Jericho was tightly shut up because of the children of [[people/Jacob|Israel]]. No one went out, and no one came in. ^1

Yahweh said to [[people/Joshua|Joshua]], "Behold, I have given Jericho into your hand, with its king and the mighty men of valor. ^2

All your men of war shall march around the city, going around the city once.  You shall do this six days. ^3

Seven priests shall bear seven trumpets of rams' horns before the ark.  On the seventh day, you shall march around the city seven times, and the priests shall blow the trumpets. ^4

It shall be that when they make a long blast with the ram's horn, and when you hear the sound of the trumpet, all the people shall shout with a great shout; and the wall of the city shall fall down flat, and the people shall go up every man straight before him." ^5

[[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] called the priests, and said to them, "Take up the ark of the covenant, and let seven priests bear seven trumpets of rams' horns before the ark of Yahweh." ^6

They said to the people, "Advance!  March around the city, and let the armed men pass on before Yahweh's ark." ^7

It was so, that when [[people/Joshua|Joshua]] had spoken to the people, the seven priests bearing the seven trumpets of rams' horns before Yahweh advanced, and blew the trumpets; and the ark of the covenant of Yahweh followed them. ^8

The armed men went before the priests who blew the trumpets, and the ark went after them.  The trumpets sounded as they went. ^9

[[people/Joshua|Joshua]] commanded the people, saying, "You shall not shout, nor let your voice be heard, neither shall any word proceed out of your mouth, until the day I tell you to shout. Then you shall shout." ^10

So he caused the ark of Yahweh to go around the city, going about it once.  Then they came into the camp, and lodged in the camp. ^11

[[people/Joshua|Joshua]] rose early in the morning, and the priests took up the ark of Yahweh. ^12

The seven priests bearing the seven trumpets of rams' horns before the ark of Yahweh went on continually, and blew the trumpets:  and the armed men went before them. The rear guard came after the ark of Yahweh.  The trumpets sounded as they went. ^13

The second day they marched around the city once, and returned into the camp.  They did this six days. ^14

It happened on the seventh day, that they rose early at the dawning of the day, and marched around the city in the same way seven times. Only on this day they marched around the city seven times. ^15

It happened at the seventh time, when the priests blew the trumpets, [[people/Joshua|Joshua]] said to the people, "Shout, for Yahweh has given you the city! ^16

The city shall be devoted, even it and all that is in it, to Yahweh. Only [[people/Rahab|Rahab]] the prostitute shall live, she and all who are with her in the house, because she hid the messengers that we sent. ^17

But as for you, only keep yourselves from the devoted thing, lest when you have devoted it, you take of the devoted thing; so would you make the camp of [[people/Jacob|Israel]] accursed, and trouble it. ^18

But all the silver, and gold, and vessels of brass and iron, are holy to Yahweh.  They shall come into Yahweh's treasury." ^19

So the people shouted, and the priests blew the trumpets. It happened, when the people heard the sound of the trumpet, that the people shouted with a great shout, and the wall fell down flat, so that the people went up into the city, every man straight before him, and they took the city. ^20

They utterly destroyed all that was in the city, both man and woman, both young and old, and ox, and sheep, and donkey, with the edge of the sword. ^21

[[people/Joshua|Joshua]] said to the two men who had spied out the land, "Go into the prostitute's house, and bring out from there the woman and all that she has, as you swore to her." ^22

The young men who were spies went in, and brought out [[people/Rahab|Rahab]] with her father, her mother, her brothers, and all that she had. They also brought out all her relatives, and they set them outside of the camp of Israel. ^23

They burnt the city with fire, and all that was in it. Only they put the silver, the gold, and the vessels of brass and of iron into the treasury of Yahweh's house. ^24

But [[people/Rahab|Rahab]] the prostitute, her father's household, and all that she had, [[people/Joshua|Joshua]] saved alive.  She lived in the midst of Israel to this day, because she hid the messengers, whom Joshua sent to spy out Jericho. ^25

[[people/Joshua|Joshua]] charged them with an oath at that time, saying, "Cursed be the man before Yahweh, who rises up and builds this city Jericho. With the loss of his firstborn shall he lay its foundation, and with the loss of his youngest son shall he set up its gates." ^26

So Yahweh was with [[people/Joshua|Joshua]]; and his fame was in all the land. ^27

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