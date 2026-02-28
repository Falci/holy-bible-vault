---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 39
verses: 18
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
## Chapter 39
It happened when Jerusalem was taken, (in the ninth year of [[people/Mattaniah|Zedekiah]] king of Judah, in the tenth month, came [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon and all his army against Jerusalem, and besieged it; ^1

in the eleventh year of [[people/Mattaniah|Zedekiah]], in the fourth month, the ninth day of the month, a breach was made in the city), ^2

that all the princes of the king of Babylon came in, and sat in the middle gate, [to wit], Nergal Sharezer, Samgarnebo, Sarsechim, Rabsaris, Nergal Sharezer, Rabmag, with all the rest of the princes of the king of Babylon. ^3

It happened that, when [[people/Mattaniah|Zedekiah]] the king of Judah and all the men of war saw them, then they fled, and went forth out of the city by night, by the way of the king's garden, through the gate between the two walls; and he went out toward the Arabah. ^4

But the army of the Chaldeans pursued after them, and overtook [[people/Mattaniah|Zedekiah]] in the plains of Jericho:  and when they had taken him, they brought him up to [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon to Riblah in the land of Hamath; and he gave judgment on him. ^5

Then the king of Babylon killed the sons of [[people/Mattaniah|Zedekiah]] in Riblah before his eyes:  also the king of Babylon killed all the nobles of Judah. ^6

Moreover he put out [[people/Mattaniah|Zedekiah]]'s eyes, and bound him in fetters, to carry him to Babylon. ^7

The Chaldeans burned the king's house, and the houses of the people, with fire, and broke down the walls of Jerusalem. ^8

Then [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard carried away captive into Babylon the residue of the people who remained in the city, the deserters also who fell away to him, and the residue of the people who remained. ^9

But [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard left of the poor of the people, who had nothing, in the land of Judah, and gave them vineyards and fields at the same time. ^10

Now [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon gave charge concerning [[people/Jeremiah_6|Jeremiah]] to [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard, saying, ^11

Take him, and look well to him, and do him no harm; but do to him even as he shall tell you. ^12

So [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard sent, and [[people/Nebushazban|Nebushazban]], Rabsaris, and Nergal Sharezer, Rabmag, and all the chief officers of the king of Babylon; ^13

they sent, and took [[people/Jeremiah_6|Jeremiah]] out of the court of the guard, and committed him to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], the son of [[people/Shaphan|Shaphan]], that he should carry him home: so he lived among the people. ^14

Now the word of Yahweh came to [[people/Jeremiah_6|Jeremiah]], while he was shut up in the court of the guard, saying, ^15

Go, and speak to Ebedmelech the Ethiopian, saying, Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Behold, I will bring my words on this city for evil, and not for good; and they shall be accomplished before you in that day. ^16

But I will deliver you in that day, says Yahweh; and you shall not be given into the hand of the men of whom you are afraid. ^17

For I will surely save you, and you shall not fall by the sword, but your life shall be for a prey to you; because you have put your trust in me, says Yahweh. ^18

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