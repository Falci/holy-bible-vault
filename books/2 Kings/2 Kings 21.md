---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 21
verses: 26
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
## Chapter 21
[[people/Manasseh_3|Manasseh]] was twelve years old when he began to reign; and he reigned fifty-five years in Jerusalem:  and his mother's name was [[people/Hephzibah|Hephzibah]]. ^1

He did that which was evil in the sight of Yahweh, after the abominations of the nations whom Yahweh cast out before the children of [[people/Jacob|Israel]]. ^2

For he built again the high places which [[people/Hezekiah|Hezekiah]] his father had destroyed; and he reared up altars for Baal, and made an Asherah, as did [[people/Ahab|Ahab]] king of Israel, and worshiped all the army of the sky, and served them. ^3

He built altars in the house of Yahweh, of which Yahweh said, In Jerusalem will I put my name. ^4

He built altars for all the army of the sky in the two courts of the house of Yahweh. ^5

He made his son to pass through the fire, and practiced sorcery, and used enchantments, and dealt with those who had familiar spirits, and with wizards:  he worked much evil in the sight of Yahweh, to provoke him to anger. ^6

He set the engraved image of Asherah, that he had made, in the house of which Yahweh said to [[people/David|David]] and to [[people/Solomon|Solomon]] his son, In this house, and in Jerusalem, which I have chosen out of all the tribes of Israel, will I put my name forever; ^7

neither will I cause the feet of Israel to wander any more out of the land which I gave their fathers, if only they will observe to do according to all that I have commanded them, and according to all the law that my servant Moses commanded them. ^8

But they didn't listen:  and [[people/Manasseh_3|Manasseh]] seduced them to do that which is evil more than did the nations whom Yahweh destroyed before the children of [[people/Jacob|Israel]]. ^9

Yahweh spoke by his servants the prophets, saying, ^10

Because [[people/Manasseh_3|Manasseh]] king of Judah has done these abominations, and has done wickedly above all that the Amorites did, who were before him, and has made Judah also to sin with his idols; ^11

therefore thus says Yahweh, the God of Israel, Behold, I bring such evil on Jerusalem and Judah, that whoever hears of it, both his ears shall tingle. ^12

I will stretch over Jerusalem the line of Samaria, and the plummet of the house of [[people/Ahab|Ahab]]; and I will wipe Jerusalem as a man wipes a dish, wiping it and turning it upside down. ^13

I will cast off the remnant of my inheritance, and deliver them into the hand of their enemies; and they shall become a prey and a spoil to all their enemies; ^14

because they have done that which is evil in my sight, and have provoked me to anger, since the day their fathers came forth out of Egypt, even to this day. ^15

Moreover [[people/Manasseh_3|Manasseh]] shed innocent blood very much, until he had filled Jerusalem from one end to another; besides his sin with which he made Judah to sin, in doing that which was evil in the sight of Yahweh. ^16

Now the rest of the acts of [[people/Manasseh_3|Manasseh]], and all that he did, and his sin that he sinned, aren't they written in the book of the chronicles of the kings of Judah? ^17

[[people/Manasseh_3|Manasseh]] slept with his fathers, and was buried in the garden of his own house, in the garden of [[people/Uzza|Uzza]]:  and [[people/Amon_2|Amon]] his son reigned in his place. ^18

[[people/Amon_2|Amon]] was twenty-two years old when he began to reign; and he reigned two years in Jerusalem:  and his mother's name was [[people/Meshullemeth|Meshullemeth]] the daughter of [[people/Haruz|Haruz]] of Jotbah. ^19

He did that which was evil in the sight of Yahweh, as did [[people/Manasseh_3|Manasseh]] his father. ^20

He walked in all the way that his father walked in, and served the idols that his father served, and worshiped them: ^21

and he forsook Yahweh, the God of his fathers, and didn't walk in the way of Yahweh. ^22

The servants of [[people/Amon_2|Amon]] conspired against him, and put the king to death in his own house. ^23

But the people of the land killed all those who had conspired against king Amon; and the people of the land made [[people/Josiah|Josiah]] his son king in his place. ^24

Now the rest of the acts of [[people/Amon_2|Amon]] which he did, aren't they written in the book of the chronicles of the kings of Judah? ^25

He was buried in his tomb in the garden of [[people/Uzza|Uzza]]: and [[people/Josiah|Josiah]] his son reigned in his place. ^26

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