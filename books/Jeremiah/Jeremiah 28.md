---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 28
verses: 17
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
## Chapter 28
It happened the same year, in the beginning of the reign of [[people/Mattaniah|Zedekiah]] king of Judah, in the fourth year, in the fifth month, that [[people/Hananiah_10|Hananiah]] the son of [[people/Azzur_2|Azzur]], the prophet, who was of Gibeon, spoke to me in the house of Yahweh, in the presence of the priests and of all the people, saying, ^1

Thus speaks Yahweh of Armies, the [[people/YHVH|God of Israel]], saying, I have broken the yoke of the king of Babylon. ^2

Within two full years will I bring again into this place all the vessels of Yahweh's house, that [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon took away from this place, and carried to Babylon: ^3

and I will bring again to this place [[people/Jehoiachin|Jeconiah]] the son of [[people/Eliakim_2|Jehoiakim]], king of Judah, with all the captives of Judah, who went to Babylon, says Yahweh; for I will break the yoke of the king of Babylon. ^4

Then the prophet [[people/Jeremiah_6|Jeremiah]] said to the prophet [[people/Hananiah_10|Hananiah]] in the presence of the priests, and in the presence of all the people who stood in the house of Yahweh, ^5

even the prophet [[people/Jeremiah_6|Jeremiah]] said, Amen:  Yahweh do so; Yahweh perform your words which you have prophesied, to bring again the vessels of Yahweh's house, and all them of the captivity, from Babylon to this place. ^6

Nevertheless hear you now this word that I speak in your ears, and in the ears of all the people: ^7

The prophets who have been before me and before you of old prophesied against many countries, and against great kingdoms, of war, and of evil, and of pestilence. ^8

The prophet who prophesies of peace, when the word of the prophet shall happen, then shall the prophet be known, that Yahweh has truly sent him. ^9

Then [[people/Hananiah_10|Hananiah]] the prophet took the bar from off the prophet [[people/Jeremiah_6|Jeremiah]]'s neck, and broke it. ^10

[[people/Hananiah_10|Hananiah]] spoke in the presence of all the people, saying, Thus says Yahweh:  Even so will I break the yoke of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon within two full years from off the neck of all the nations.  The prophet [[people/Jeremiah_6|Jeremiah]] went his way. ^11

Then the word of Yahweh came to [[people/Jeremiah_6|Jeremiah]], after that [[people/Hananiah_10|Hananiah]] the prophet had broken the bar from off the neck of the prophet Jeremiah, saying, ^12

Go, and tell [[people/Hananiah_10|Hananiah]], saying, Thus says Yahweh:  You have broken the bars of wood; but you have made in their place bars of iron. ^13

For thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  I have put a yoke of iron on the neck of all these nations, that they may serve [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon; and they shall serve him: and I have given him the animals of the field also. ^14

Then said the prophet [[people/Jeremiah_6|Jeremiah]] to [[people/Hananiah_10|Hananiah]] the prophet, Hear now, Hananiah:  Yahweh has not sent you; but you make this people to trust in a lie. ^15

Therefore thus says Yahweh, Behold, I will send you away from off the surface of the earth:  this year you shall die, because you have spoken rebellion against Yahweh. ^16

So [[people/Hananiah_10|Hananiah]] the prophet died the same year in the seventh month. ^17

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