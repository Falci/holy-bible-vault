---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 14
verses: 17
---
# 1 Chronicles 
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
## Chapter 14
[[people/Hiram|Hiram]] king of Tyre sent messengers to [[people/David|David]], and cedar trees, and masons, and carpenters, to build him a house. ^1

[[people/David|David]] perceived that Yahweh had established him king over Israel; for his kingdom was exalted on high, for his people Israel's sake. ^2

[[people/David|David]] took more wives at Jerusalem; and David became the father of more sons and daughters. ^3

These are the names of the children whom he had in Jerusalem:  [[people/Shammua_2|Shammua]], and [[people/Shobab|Shobab]], [[people/Nathan|Nathan]], and [[people/Solomon|Solomon]], ^4

and [[people/Ibhar|Ibhar]], and [[people/Elishua|Elishua]], and [[people/Eliphelet_3|Elpelet]], ^5

and [[people/Nogah|Nogah]], and [[people/Nepheg_2|Nepheg]], and [[people/Japhia_2|Japhia]], ^6

and [[people/Elishama_2|Elishama]], and Beeliada, and [[people/Eliphelet|Eliphelet]]. ^7

When the Philistines heard that [[people/David|David]] was anointed king over all Israel, all the Philistines went up to seek David: and David heard of it, and went out against them. ^8

Now the Philistines had come and made a raid in the valley of Rephaim. ^9

[[people/David|David]] inquired of [[people/YHVH|God]], saying, Shall I go up against the Philistines? and will you deliver them into my hand? Yahweh said to him, Go up; for I will deliver them into your hand. ^10

So they came up to Baal Perazim, and [[people/David|David]] struck them there; and David said, [[people/YHVH|God]] has broken my enemies by my hand, like the breach of waters.  Therefore they called the name of that place Baal Perazim. ^11

They left their gods there; and [[people/David|David]] gave commandment, and they were burned with fire. ^12

The Philistines yet again made a raid in the valley. ^13

[[people/David|David]] inquired again of [[people/YHVH|God]]; and God said to him, You shall not go up after them:  turn away from them, and come on them over against the mulberry trees. ^14

It shall be, when you hear the sound of marching in the tops of the mulberry trees, that then you shall go out to battle; for [[people/YHVH|God]] is gone out before you to strike the army of the Philistines. ^15

[[people/David|David]] did as [[people/YHVH|God]] commanded him:  and they struck the army of the Philistines from Gibeon even to Gezer. ^16

The fame of [[people/David|David]] went out into all lands; and Yahweh brought the fear of him on all nations. ^17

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