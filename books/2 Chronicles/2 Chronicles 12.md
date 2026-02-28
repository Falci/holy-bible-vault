---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 12
verses: 16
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
## Chapter 12
It happened, when the kingdom of [[people/Rehoboam|Rehoboam]] was established, and he was strong, that he forsook the law of Yahweh, and all Israel with him. ^1

It happened in the fifth year of king Rehoboam, that [[people/Pharaoh_5|Shishak]] king of Egypt came up against Jerusalem, because they had trespassed against Yahweh, ^2

with twelve hundred chariots, and sixty thousand horsemen. The people were without number who came with him out of Egypt: the Lubim, the Sukkiim, and the Ethiopians. ^3

He took the fortified cities which pertained to Judah, and came to Jerusalem. ^4

Now [[people/Shemaiah|Shemaiah]] the prophet came to [[people/Rehoboam|Rehoboam]], and to the princes of Judah, who were gathered together to Jerusalem because of [[people/Pharaoh_5|Shishak]], and said to them, Thus says Yahweh, You have forsaken me, therefore have I also left you in the hand of Shishak. ^5

Then the princes of Israel and the king humbled themselves; and they said, Yahweh is righteous. ^6

When Yahweh saw that they humbled themselves, the word of Yahweh came to [[people/Shemaiah|Shemaiah]], saying, They have humbled themselves: I will not destroy them; but I will grant them some deliverance, and my wrath shall not be poured out on Jerusalem by the hand of [[people/Pharaoh_5|Shishak]]. ^7

Nevertheless they shall be his servants, that they may know my service, and the service of the kingdoms of the countries. ^8

So [[people/Pharaoh_5|Shishak]] king of Egypt came up against Jerusalem, and took away the treasures of the house of Yahweh, and the treasures of the king's house:  he took all away: he took away also the shields of gold which [[people/Solomon|Solomon]] had made. ^9

[[people/Rehoboam|King Rehoboam]] made in their place shields of brass, and committed them to the hands of the captains of the guard, who kept the door of the king's house. ^10

It was so, that as often as the king entered into the house of Yahweh, the guard came and bore them, and brought them back into the guard chamber. ^11

When he humbled himself, the wrath of Yahweh turned from him, so as not to destroy him altogether:  and moreover in Judah there were good things [found]. ^12

So king [[people/Rehoboam|Rehoboam]] strengthened himself in Jerusalem, and reigned: for Rehoboam was forty-one years old when he began to reign, and he reigned seventeen years in Jerusalem, the city which Yahweh had chosen out of all the tribes of Israel, to put his name there: and his mother's name was [[people/Naamah_2|Naamah]] the Ammonitess. ^13

He did that which was evil, because he didn't set his heart to seek Yahweh. ^14

Now the acts of [[people/Rehoboam|Rehoboam]], first and last, aren't they written in the histories of [[people/Shemaiah|Shemaiah]] the prophet and of [[people/Iddo_4|Iddo]] the seer, after the manner of genealogies?  There were wars between Rehoboam and [[people/Jeroboam|Jeroboam]] continually. ^15

[[people/Rehoboam|Rehoboam]] slept with his fathers, and was buried in the city of [[people/David|David]]: and [[people/Abijam|Abijah]] his son reigned in his place. ^16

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