---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 24
verses: 20
---
# 2 Kings 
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
## Chapter 24
In his days [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon came up, and [[people/Eliakim_2|Jehoiakim]] became his servant three years:  then he turned and rebelled against him. ^1

Yahweh sent against him bands of the Chaldeans, and bands of the Syrians, and bands of the Moabites, and bands of the children of Ammon, and sent them against Judah to destroy it, according to the word of Yahweh, which he spoke by his servants the prophets. ^2

Surely at the commandment of Yahweh came this on Judah, to remove them out of his sight, for the sins of [[people/Manasseh_3|Manasseh]], according to all that he did, ^3

and also for the innocent blood that he shed; for he filled Jerusalem with innocent blood:  and Yahweh would not pardon. ^4

Now the rest of the acts of [[people/Eliakim_2|Jehoiakim]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^5

So [[people/Eliakim_2|Jehoiakim]] slept with his fathers; and [[people/Jehoiachin|Jehoiachin]] his son reigned in his place. ^6

The king of Egypt didn't come again out of his land any more; for the king of Babylon had taken, from the brook of Egypt to the river Euphrates, all that pertained to the king of Egypt. ^7

[[people/Jehoiachin|Jehoiachin]] was eighteen years old when he began to reign; and he reigned in Jerusalem three months:  and his mother's name was [[people/Nehushta|Nehushta]] the daughter of [[people/Elnathan|Elnathan]] of Jerusalem. ^8

He did that which was evil in the sight of Yahweh, according to all that his father had done. ^9

At that time the servants of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon came up to Jerusalem, and the city was besieged. ^10

[[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon came to the city, while his servants were besieging it; ^11

and [[people/Jehoiachin|Jehoiachin]] the king of Judah went out to the king of Babylon, he, and his mother, and his servants, and his princes, and his officers:  and the king of Babylon took him in the eighth year of his reign. ^12

He carried out there all the treasures of the house of Yahweh, and the treasures of the king's house, and cut in pieces all the vessels of gold, which [[people/Solomon|Solomon]] king of Israel had made in the temple of Yahweh, as Yahweh had said. ^13

He carried away all Jerusalem, and all the princes, and all the mighty men of valor, even ten thousand captives, and all the craftsmen and the smiths; none remained, save the poorest sort of the people of the land. ^14

He carried away [[people/Jehoiachin|Jehoiachin]] to Babylon; and the king's mother, and the king's wives, and his officers, and the chief men of the land, carried he into captivity from Jerusalem to Babylon. ^15

All the men of might, even seven thousand, and the craftsmen and the smiths one thousand, all of them strong and apt for war, even them the king of Babylon brought captive to Babylon. ^16

The king of Babylon made [[people/Mattaniah|Mattaniah]], [Jehoiachin's] father's brother, king is his place, and changed his name to [[people/Mattaniah|Zedekiah]]. ^17

[[people/Mattaniah|Zedekiah]] was twenty-one years old when he began to reign; and he reigned eleven years in Jerusalem:  and his mother's name was [[people/Hamutal|Hamutal]] the daughter of [[people/Jeremiah|Jeremiah]] of Libnah. ^18

He did that which was evil in the sight of Yahweh, according to all that [[people/Eliakim_2|Jehoiakim]] had done. ^19

For through the anger of Yahweh did it happen in Jerusalem and Judah, until he had cast them out from his presence. [[people/Mattaniah|Zedekiah]] rebelled against the king of Babylon. ^20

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