---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 19
verses: 15
---
# Jeremiah 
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
## Chapter 19
Thus said Yahweh, Go, and buy a potter's earthen bottle, and [take] of the elders of the people, and of the elders of the priests; ^1

and go forth to the valley of the son of Hinnom, which is by the entry of the gate Harsith, and proclaim there the words that I shall tell you; ^2

and say, Hear you the word of Yahweh, kings of Judah, and inhabitants of Jerusalem:  thus says Yahweh of Armies, the [[people/YHVH|God of Israel]], Behold, I will bring evil on this place, which whoever hears, his ears shall tingle. ^3

Because they have forsaken me, and have estranged this place, and have burned incense in it to other gods, that they didn't know, they and their fathers and the kings of Judah; and have filled this place with the blood of innocents, ^4

and have built the high places of Baal, to burn their sons in the fire for burnt offerings to Baal; which I didn't command, nor spoke it, neither came it into my mind: ^5

therefore, behold, the days come, says Yahweh, that this place shall no more be called Topheth, nor The valley of the son of Hinnom, but The valley of Slaughter. ^6

I will make void the counsel of Judah and Jerusalem in this place; and I will cause them to fall by the sword before their enemies, and by the hand of those who seek their life:  and their dead bodies will I give to be food for the birds of the sky, and for the animals of the earth. ^7

I will make this city an astonishment, and a hissing; everyone who passes thereby shall be astonished and hiss because of all the plagues of it. ^8

I will cause them to eat the flesh of their sons and the flesh of their daughters; and they shall eat everyone the flesh of his friend, in the siege and in the distress, with which their enemies, and those who seek their life, shall distress them. ^9

Then shall you break the bottle in the sight of the men who go with you, ^10

and shall tell them, Thus says Yahweh of Armies:  Even so will I break this people and this city, as one breaks a potter's vessel, that can't be made whole again; and they shall bury in Topheth, until there be no place to bury. ^11

Thus will I do to this place, says Yahweh, and to the inhabitants of it, even making this city as Topheth: ^12

and the houses of Jerusalem, and the houses of the kings of Judah, which are defiled, shall be as the place of Topheth, even all the houses on whose roofs they have burned incense to all the army of the sky, and have poured out drink offerings to other gods. ^13

Then came [[people/Jeremiah_6|Jeremiah]] from Topheth, where Yahweh had sent him to prophesy; and he stood in the court of Yahweh's house, and said to all the people: ^14

Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]], Behold, I will bring on this city and on all its towns all the evil that I have pronounced against it; because they have made their neck stiff, that they may not hear my words. ^15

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