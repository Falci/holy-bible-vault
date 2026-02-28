---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 5
verses: 25
---
# 2 Samuel 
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
## Chapter 5
Then came all the tribes of Israel to [[people/David|David]] to Hebron, and spoke, saying, Behold, we are your bone and your flesh. ^1

In times past, when [[people/Saul|Saul]] was king over us, it was you who led out and brought in Israel:  and Yahweh said to you, You shall be shepherd of my people Israel, and you shall be prince over Israel. ^2

So all the elders of Israel came to the king to Hebron; and king [[people/David|David]] made a covenant with them in Hebron before Yahweh: and they anointed [[people/David|David]] king over Israel. ^3

[[people/David|David]] was thirty years old when he began to reign, and he reigned forty years. ^4

In Hebron he reigned over Judah seven years and six months; and in Jerusalem he reigned thirty-three years over all Israel and Judah. ^5

The king and his men went to Jerusalem against the Jebusites, the inhabitants of the land, who spoke to [[people/David|David]], saying, Except you take away the blind and the lame, you shall not come in here; thinking, David can't come in here. ^6

Nevertheless [[people/David|David]] took the stronghold of Zion; the same is the city of David. ^7

[[people/David|David]] said on that day, Whoever strikes the Jebusites, let him get up to the watercourse, and [strike] the lame and the blind, who are hated of David's soul. Therefore they say, There are the blind and the lame; he can't come into the house. ^8

[[people/David|David]] lived in the stronghold, and called it the city of David. David built round about from Millo and inward. ^9

[[people/David|David]] grew greater and greater; for Yahweh, the God of Armies, was with him. ^10

[[people/Hiram|Hiram]] king of Tyre sent messengers to [[people/David|David]], and cedar trees, and carpenters, and masons; and they built David a house. ^11

[[people/David|David]] perceived that Yahweh had established him king over Israel, and that he had exalted his kingdom for his people Israel's sake. ^12

[[people/David|David]] took him more concubines and wives out of Jerusalem, after he was come from Hebron; and there were yet sons and daughters born to David. ^13

These are the names of those who were born to him in Jerusalem:  [[people/Shammua_2|Shammua]], and [[people/Shobab|Shobab]], and [[people/Nathan|Nathan]], and [[people/Solomon|Solomon]], ^14

and [[people/Ibhar|Ibhar]], and [[people/Elishua|Elishua]], and [[people/Nepheg_2|Nepheg]], and [[people/Japhia_2|Japhia]], ^15

and [[people/Elishama_2|Elishama]], and [[people/Eliada|Eliada]], and [[people/Eliphelet|Eliphelet]]. ^16

When the Philistines heard that they had anointed [[people/David|David]] king over Israel, all the Philistines went up to seek David; and David heard of it, and went down to the stronghold. ^17

Now the Philistines had come and spread themselves in the valley of Rephaim. ^18

[[people/David|David]] inquired of Yahweh, saying, Shall I go up against the Philistines? will you deliver them into my hand? Yahweh said to David, Go up; for I will certainly deliver the Philistines into your hand. ^19

[[people/David|David]] came to Baal Perazim, and David struck them there; and he said, Yahweh has broken my enemies before me, like the breach of waters. Therefore he called the name of that place Baal Perazim. ^20

They left their images there; and [[people/David|David]] and his men took them away. ^21

The Philistines came up yet again, and spread themselves in the valley of Rephaim. ^22

When [[people/David|David]] inquired of Yahweh, he said, You shall not go up: make a circuit behind them, and come on them over against the mulberry trees. ^23

It shall be, when you hear the sound of marching in the tops of the mulberry trees, that then you shall bestir yourself; for then is Yahweh gone out before you to strike the army of the Philistines. ^24

[[people/David|David]] did so, as Yahweh commanded him, and struck the Philistines from Geba until you come to Gezer. ^25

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