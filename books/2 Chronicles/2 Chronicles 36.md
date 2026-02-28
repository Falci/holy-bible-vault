---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 36
verses: 23
---
# 2 Chronicles 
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
## Chapter 36
Then the people of the land took Jehoahaz the son of [[people/Josiah|Josiah]], and made him king in his father's place in Jerusalem. ^1

[[people/Jehoahaz_2|Joahaz]] was twenty-three years old when he began to reign; and he reigned three months in Jerusalem. ^2

The king of Egypt deposed him at Jerusalem, and fined the land one hundred talents of silver and a talent of gold. ^3

The king of Egypt made [[people/Eliakim_2|Eliakim]] his brother king over Judah and Jerusalem, and changed his name to [[people/Eliakim_2|Jehoiakim]]. [[people/Pharaoh Neco|Neco]] took [[people/Jehoahaz_2|Joahaz]] his brother, and carried him to Egypt. ^4

[[people/Eliakim_2|Jehoiakim]] was Twenty-five years old when he began to reign; and he reigned eleven years in Jerusalem:  and he did that which was evil in the sight of Yahweh his God. ^5

Against him came up [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon, and bound him in fetters, to carry him to Babylon. ^6

[[people/Nebuchadnezzar|Nebuchadnezzar]] also carried of the vessels of the house of Yahweh to Babylon, and put them in his temple at Babylon. ^7

Now the rest of the acts of [[people/Eliakim_2|Jehoiakim]], and his abominations which he did, and that which was found in him, behold, they are written in the book of the kings of Israel and Judah: and [[people/Jehoiachin|Jehoiachin]] his son reigned in his place. ^8

[[people/Jehoiachin|Jehoiachin]] was eight years old when he began to reign; and he reigned three months and ten days in Jerusalem: and he did that which was evil in the sight of Yahweh. ^9

At the return of the year king Nebuchadnezzar sent, and brought him to Babylon, with the goodly vessels of the house of Yahweh, and made [[people/Mattaniah|Zedekiah]] his brother king over Judah and Jerusalem. ^10

[[people/Mattaniah|Zedekiah]] was twenty-one years old when he began to reign; and he reigned eleven years in Jerusalem: ^11

and he did that which was evil in the sight of Yahweh his God; he didn't humble himself before [[people/Jeremiah_6|Jeremiah]] the prophet [speaking] from the mouth of Yahweh. ^12

He also rebelled against king Nebuchadnezzar, who had made him swear by [[people/YHVH|God]]:  but he stiffened his neck, and hardened his heart against turning to Yahweh, the God of Israel. ^13

Moreover all the chiefs of the priests, and the people, trespassed very greatly after all the abominations of the nations; and they polluted the house of Yahweh which he had made holy in Jerusalem. ^14

Yahweh, the God of their fathers, sent to them by his messengers, rising up early and sending, because he had compassion on his people, and on his dwelling place: ^15

but they mocked the messengers of [[people/YHVH|God]], and despised his words, and scoffed at his prophets, until the wrath of Yahweh arose against his people, until there was no remedy. ^16

Therefore he brought on them the king of the Chaldeans, who killed their young men with the sword in the house of their sanctuary, and had no compassion on young man or virgin, old man or gray-headed: he gave them all into his hand. ^17

All the vessels of the house of [[people/YHVH|God]], great and small, and the treasures of the house of Yahweh, and the treasures of the king, and of his princes, all these he brought to Babylon. ^18

They burnt the house of [[people/YHVH|God]], and broke down the wall of Jerusalem, and burnt all the palaces of it with fire, and destroyed all the goodly vessels of it. ^19

He carried those who had escaped from the sword away to Babylon; and they were servants to him and his sons until the reign of the kingdom of Persia: ^20

to fulfill the word of Yahweh by the mouth of [[people/Jeremiah_6|Jeremiah]], until the land had enjoyed its Sabbaths:  [for] as long as it lay desolate it kept Sabbath, to fulfill seventy years. ^21

Now in the first year of [[people/Cyrus|Cyrus]] king of Persia, that the word of Yahweh by the mouth of [[people/Jeremiah_6|Jeremiah]] might be accomplished, Yahweh stirred up the spirit of Cyrus king of Persia, so that he made a proclamation throughout all his kingdom, and [put it] also in writing, saying, ^22

Thus says [[people/Cyrus|Cyrus]] king of Persia, All the kingdoms of the earth has Yahweh, the God of heaven, given me; and he has charged me to build him a house in Jerusalem, which is in Judah. Whoever there is among you of all his people, Yahweh his God be with him, and let him go up. ^23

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