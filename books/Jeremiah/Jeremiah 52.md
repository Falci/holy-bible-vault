---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 52
verses: 34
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
## Chapter 52
[[people/Mattaniah|Zedekiah]] was twenty-one years old when he began to reign; and he reigned eleven years in Jerusalem:  and his mother's name was [[people/Hamutal|Hamutal]] the daughter of [[people/Jeremiah|Jeremiah]] of Libnah. ^1

He did that which was evil in the sight of Yahweh, according to all that [[people/Eliakim_2|Jehoiakim]] had done. ^2

For through the anger of Yahweh did it happen in Jerusalem and Judah, until he had cast them out from his presence. [[people/Mattaniah|Zedekiah]] rebelled against the king of Babylon. ^3

It happened in the ninth year of his reign, in the tenth month, in the tenth day of the month, that [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon came, he and all his army, against Jerusalem, and encamped against it; and they built forts against it round about. ^4

So the city was besieged to the eleventh year of king Zedekiah. ^5

In the fourth month, in the ninth day of the month, the famine was sore in the city, so that there was no bread for the people of the land. ^6

Then a breach was made in the city, and all the men of war fled, and went forth out of the city by night by the way of the gate between the two walls, which was by the king's garden; (now the Chaldeans were against the city round about;) and they went toward the Arabah. ^7

But the army of the Chaldeans pursued after the king, and overtook [[people/Mattaniah|Zedekiah]] in the plains of Jericho; and all his army was scattered from him. ^8

Then they took the king, and carried him up to the king of Babylon to Riblah in the land of Hamath; and he gave judgment on him. ^9

The king of Babylon killed the sons of [[people/Mattaniah|Zedekiah]] before his eyes: he killed also all the princes of Judah in Riblah. ^10

He put out the eyes of [[people/Mattaniah|Zedekiah]]; and the king of Babylon bound him in fetters, and carried him to Babylon, and put him in prison until the day of his death. ^11

Now in the fifth month, in the tenth day of the month, which was the nineteenth year of king Nebuchadnezzar, king of Babylon, came [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard, who stood before the king of Babylon, into Jerusalem: ^12

and he burned the house of Yahweh, and the king's house; and all the houses of Jerusalem, even every great house, burned he with fire. ^13

All the army of the Chaldeans, who were with the captain of the guard, broke down all the walls of Jerusalem round about. ^14

Then [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard carried away captive of the poorest of the people, and the residue of the people who were left in the city, and those who fell away, who fell to the king of Babylon, and the residue of the multitude. ^15

But [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard left of the poorest of the land to be vineyard keepers and farmers. ^16

The pillars of brass that were in the house of Yahweh, and the bases and the bronze sea that were in the house of Yahweh, did the Chaldeans break in pieces, and carried all the brass of them to Babylon. ^17

The pots also, and the shovels, and the snuffers, and the basins, and the spoons, and all the vessels of brass with which they ministered, took they away. ^18

The cups, and the fire pans, and the basins, and the pots, and the lampstands, and the spoons, and the bowls-- that which was of gold, in gold, and that which was of silver, in silver,--the captain of the guard took away. ^19

The two pillars, the one sea, and the twelve bronze bulls that were under the bases, which king Solomon had made for the house of Yahweh.  The brass of all these vessels was without weight. ^20

As for the pillars, the height of the one pillar was eighteen cubits; and a line of twelve cubits did compass it; and the thickness of it was four fingers:  it was hollow. ^21

A capital of brass was on it; and the height of the one capital was five cubits, with network and pomegranates on the capital round about, all of brass:  and the second pillar also had like these, and pomegranates. ^22

There were ninety-six pomegranates on the sides; all the pomegranates were one hundred on the network round about. ^23

The captain of the guard took [[people/Seraiah_2|Seraiah]] the chief priest, and [[people/Zephaniah|Zephaniah]] the second priest, and the three keepers of the threshold: ^24

and out of the city he took an officer who was set over the men of war; and seven men of those who saw the king's face, who were found in the city; and the scribe of the captain of the army, who mustered the people of the land; and sixty men of the people of the land, who were found in the midst of the city. ^25

[[people/Nebuzaradan|Nebuzaradan]] the captain of the guard took them, and brought them to the king of Babylon to Riblah. ^26

The king of Babylon struck them, and put them to death at Riblah in the land of Hamath.  So Judah was carried away captive out of his land. ^27

This is the people whom [[people/Nebuchadnezzar|Nebuchadnezzar]] carried away captive: in the seventh year three thousand twenty-three Jews; ^28

in the eighteenth year of [[people/Nebuchadnezzar|Nebuchadnezzar]] he carried away captive from Jerusalem eight hundred thirty-two persons; ^29

in the three and twentieth year of [[people/Nebuchadnezzar|Nebuchadnezzar]] [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard carried away captive of the Jews seven hundred forty-five persons:  all the persons were four thousand and six hundred. ^30

It happened in the seven and thirtieth year of the captivity of [[people/Jehoiachin|Jehoiachin]] king of Judah, in the twelfth month, in the five and twentieth day of the month, that Evilmerodach king of Babylon, in the [first] year of his reign, lifted up the head of Jehoiachin king of Judah, and brought him forth out of prison; ^31

and he spoke kindly to him, and set his throne above the throne of the kings who were with him in Babylon, ^32

and changed his prison garments.  [[[people/Jehoiachin|Jehoiachin]]] ate bread before him continually all the days of his life: ^33

and for his allowance, there was a continual allowance given him by the king of Babylon, every day a portion until the day of his death, all the days of his life. ^34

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