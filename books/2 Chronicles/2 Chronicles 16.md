---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 16
verses: 14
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
## Chapter 16
In the six and thirtieth year of the reign of [[people/Asa|Asa]], [[people/Baasha|Baasha]] king of Israel went up against Judah, and built Ramah, that he might not allow anyone to go out or come in to Asa king of Judah. ^1

Then [[people/Asa|Asa]] brought out silver and gold out of the treasures of the house of Yahweh and of the king's house, and sent to Ben Hadad king of Syria, who lived at Damascus, saying, ^2

[There is] a league between me and you, as [there was] between my father and your father:  behold, I have sent you silver and gold; go, break your league with [[people/Baasha|Baasha]] king of Israel, that he may depart from me. ^3

Ben Hadad listened to king Asa, and sent the captains of his armies against the cities of Israel; and they struck Ijon, and Dan, and Abel Maim, and all the storage cities of Naphtali. ^4

It happened, when [[people/Baasha|Baasha]] heard of it, that he left off building Ramah, and let his work cease. ^5

Then Asa the king took all Judah; and they carried away the stones of Ramah, and the timber of it, with which [[people/Baasha|Baasha]] had built; and he built therewith Geba and Mizpah. ^6

At that time [[people/Hanani|Hanani]] the seer came to [[people/Asa|Asa]] king of Judah, and said to him, Because you have relied on the king of Syria, and have not relied on Yahweh your God, therefore is the army of the king of Syria escaped out of your hand. ^7

Weren't the Ethiopians and the Lubim a huge army, with chariots and horsemen exceeding many? yet, because you did rely on Yahweh, he delivered them into your hand. ^8

For the eyes of Yahweh run back and forth throughout the whole earth, to show himself strong in the behalf of them whose heart is perfect toward him.  Herein you have done foolishly; for from henceforth you shall have wars. ^9

Then [[people/Asa|Asa]] was angry with the seer, and put him in the prison; for he was in a rage with him because of this thing. Asa oppressed some of the people at the same time. ^10

Behold, the acts of [[people/Asa|Asa]], first and last, behold, they are written in the book of the kings of Judah and Israel. ^11

In the thirty-ninth year of his reign [[people/Asa|Asa]] was diseased in his feet; his disease was exceeding great:  yet in his disease he didn't seek Yahweh, but to the physicians. ^12

[[people/Asa|Asa]] slept with his fathers, and died in the one and fortieth year of his reign. ^13

They buried him in his own tombs, which he had hewn out for himself in the city of [[people/David|David]], and laid him in the bed which was filled with sweet odors and various kinds [of spices] prepared by the perfumers' art:  and they made a very great burning for him. ^14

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