---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 38
verses: 23
---
# Ezekiel 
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
## Chapter 38
The word of Yahweh came to me, saying, ^1

[[people/Ezekiel|Son of man]], set your face toward [[people/Gog_2|Gog]], of the land of Magog, the prince of Rosh, Meshech, and Tubal, and prophesy against him, ^2

and say, Thus says the Lord Yahweh:  Behold, I am against you, [[people/Gog_2|Gog]], prince of Rosh, Meshech, and Tubal: ^3

and I will turn you about, and put hooks into your jaws, and I will bring you forth, and all your army, horses and horsemen, all of them clothed in full armor, a great company with buckler and shield, all of them handling swords; ^4

Persia, Cush, and Put with them, all of them with shield and helmet; ^5

Gomer, and all his hordes; the house of Togarmah in the uttermost parts of the north, and all his hordes; even many peoples with you. ^6

Be prepared, yes, prepare yourself, you, and all your companies who are assembled to you, and be a guard to them. ^7

After many days you shall be visited:  in the latter years you shall come into the land that is brought back from the sword, that is gathered out of many peoples, on the mountains of Israel, which have been a continual waste; but it is brought forth out of the peoples, and they shall dwell securely, all of them. ^8

You shall ascend, you shall come like a storm, you shall be like a cloud to cover the land, you, and all your hordes, and many peoples with you. ^9

Thus says the Lord Yahweh:  It shall happen in that day, that things shall come into your mind, and you shall devise an evil device: ^10

and you shall say, I will go up to the land of unwalled villages; I will go to those who are at rest, who dwell securely, all of them dwelling without walls, and having neither bars nor gates; ^11

to take the spoil and to take the prey; to turn your hand against the waste places that are [now] inhabited, and against the people who are gathered out of the nations, who have gotten livestock and goods, who dwell in the middle of the earth. ^12

Sheba, and Dedan, and the merchants of Tarshish, with all the young lions of it, shall tell you, Are you come to take the spoil? have you assembled your company to take the prey? to carry away silver and gold, to take away livestock and goods, to take great spoil? ^13

Therefore, son of man, prophesy, and tell [[people/Gog_2|Gog]], Thus says the Lord Yahweh:  In that day when my people Israel dwells securely, shall you not know it? ^14

You shall come from your place out of the uttermost parts of the north, you, and many peoples with you, all of them riding on horses, a great company and a mighty army; ^15

and you shall come up against my people Israel, as a cloud to cover the land:  it shall happen in the latter days, that I will bring you against my land, that the nations may know me, when I shall be sanctified in you, [[people/Gog_2|Gog]], before their eyes. ^16

Thus says the Lord Yahweh:  Are you he of whom I spoke in old time by my servants the prophets of Israel, who prophesied in those days for [many] years that I would bring you against them? ^17

It shall happen in that day, when [[people/Gog_2|Gog]] shall come against the land of Israel, says the Lord Yahweh, that my wrath shall come up into my nostrils. ^18

For in my jealousy and in the fire of my wrath have I spoken, Surely in that day there shall be a great shaking in the land of Israel; ^19

so that the fish of the sea, and the birds of the sky, and the animals of the field, and all creeping things who creep on the earth, and all the men who are on the surface of the earth, shall shake at my presence, and the mountains shall be thrown down, and the steep places shall fall, and every wall shall fall to the ground. ^20

I will call for a sword against him to all my mountains, says the Lord Yahweh:  every man's sword shall be against his brother. ^21

With pestilence and with blood will I enter into judgment with him; and I will rain on him, and on his hordes, and on the many peoples who are with him, an overflowing shower, and great hailstones, fire, and sulfur. ^22

I will magnify myself, and sanctify myself, and I will make myself known in the eyes of many nations; and they shall know that I am Yahweh. ^23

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