---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 33
verses: 25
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
## Chapter 33
[[people/Manasseh_3|Manasseh]] was twelve years old when he began to reign; and he reigned fifty-five years in Jerusalem. ^1

He did that which was evil in the sight of Yahweh, after the abominations of the nations whom Yahweh cast out before the children of [[people/Jacob|Israel]]. ^2

For he built again the high places which [[people/Hezekiah|Hezekiah]] his father had broken down; and he reared up altars for the Baals, and made Asheroth, and worshiped all the army of the sky, and served them. ^3

He built altars in the house of Yahweh, of which Yahweh said, In Jerusalem shall my name be forever. ^4

He built altars for all the army of the sky in the two courts of the house of Yahweh. ^5

He also made his children to pass through the fire in the valley of the son of Hinnom; and he practiced sorcery, and used enchantments, and practiced sorcery, and dealt with those who had familiar spirits, and with wizards: he worked much evil in the sight of Yahweh, to provoke him to anger. ^6

He set the engraved image of the idol, which he had made, in the house of [[people/YHVH|God]], of which God said to [[people/David|David]] and to [[people/Solomon|Solomon]] his son, In this house, and in Jerusalem, which I have chosen out of all the tribes of Israel, will I put my name forever: ^7

neither will I any more remove the foot of Israel from off the land which I have appointed for your fathers, if only they will observe to do all that I have commanded them, even all the law and the statutes and the ordinances [given] by [[people/Moses|Moses]]. ^8

[[people/Manasseh_3|Manasseh]] seduced Judah and the inhabitants of Jerusalem, so that they did evil more than did the nations whom Yahweh destroyed before the children of [[people/Jacob|Israel]]. ^9

Yahweh spoke to [[people/Manasseh_3|Manasseh]], and to his people; but they gave no heed. ^10

Therefore Yahweh brought on them the captains of the army of the king of Assyria, who took [[people/Manasseh_3|Manasseh]] in chains, and bound him with fetters, and carried him to Babylon. ^11

When he was in distress, he begged Yahweh his God, and humbled himself greatly before the God of his fathers. ^12

He prayed to him; and he was entreated of him, and heard his supplication, and brought him again to Jerusalem into his kingdom. Then [[people/Manasseh_3|Manasseh]] knew that Yahweh he was [[people/YHVH|God]]. ^13

Now after this he built an outer wall to the city of David, on the west side of Gihon, in the valley, even to the entrance at the fish gate; and he compassed Ophel about [with it], and raised it up to a very great height:  and he put valiant captains in all the fortified cities of Judah. ^14

He took away the foreign gods, and the idol out of the house of Yahweh, and all the altars that he had built in the mountain of the house of Yahweh, and in Jerusalem, and cast them out of the city. ^15

He built up the altar of Yahweh, and offered thereon sacrifices of peace offerings and of thanksgiving, and commanded Judah to serve Yahweh, the God of Israel. ^16

Nevertheless the people sacrificed still in the high places, but only to Yahweh their God. ^17

Now the rest of the acts of [[people/Manasseh_3|Manasseh]], and his prayer to his [[people/YHVH|God]], and the words of the seers who spoke to him in the name of Yahweh, the God of Israel, behold, they are written among the acts of the kings of Israel. ^18

His prayer also, and how [[[people/YHVH|God]]] was entreated of him, and all his sin and his trespass, and the places in which he built high places, and set up the Asherim and the engraved images, before he humbled himself:  behold, they are written in the history of Hozai. ^19

So [[people/Manasseh_3|Manasseh]] slept with his fathers, and they buried him in his own house:  and [[people/Amon_2|Amon]] his son reigned in his place. ^20

[[people/Amon_2|Amon]] was twenty-two years old when he began to reign; and he reigned two years in Jerusalem. ^21

He did that which was evil in the sight of Yahweh, as did [[people/Manasseh_3|Manasseh]] his father; and [[people/Amon_2|Amon]] sacrificed to all the engraved images which Manasseh his father had made, and served them. ^22

He didn't humble himself before Yahweh, as [[people/Manasseh_3|Manasseh]] his father had humbled himself; but this same [[people/Amon_2|Amon]] trespassed more and more. ^23

His servants conspired against him, and put him to death in his own house. ^24

But the people of the land killed all those who had conspired against king Amon; and the people of the land made [[people/Josiah|Josiah]] his son king in his place. ^25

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