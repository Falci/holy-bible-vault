---
type: chapter
book: Exodus 
book_id: 2 
chapter: 17
verses: 16
---
# Exodus 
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
## Chapter 17
All the congregation of the children of [[people/Jacob|Israel]] traveled from the wilderness of Sin, by their journeys, according to Yahweh's commandment, and encamped in Rephidim; but there was no water for the people to drink. ^1

Therefore the people quarreled with [[people/Moses|Moses]], and said, "Give us water to drink."  Moses said to them, "Why do you quarrel with me? Why do you test Yahweh?" ^2

The people were thirsty for water there; and the people murmured against [[people/Moses|Moses]], and said, "Why have you brought us up out of Egypt, to kill us, our children, and our livestock with thirst?" ^3

[[people/Moses|Moses]] cried to Yahweh, saying, "What shall I do with these people? They are almost ready to stone me." ^4

Yahweh said to [[people/Moses|Moses]], "Walk on before the people, and take the elders of [[people/Jacob|Israel]] with you, and take the rod in your hand with which you struck the Nile, and go. ^5

Behold, I will stand before you there on the rock in Horeb. You shall strike the rock, and water will come out of it, that the people may drink."  [[people/Moses|Moses]] did so in the sight of the elders of [[people/Jacob|Israel]]. ^6

He called the name of the place Massah,{Massah means testing.} and Meribah,{Meribah means quarreling.} because the children of [[people/Jacob|Israel]] quarreled, and because they tested Yahweh, saying, "Is Yahweh among us, or not?" ^7

Then Amalek came and fought with Israel in Rephidim. ^8

[[people/Moses|Moses]] said to [[people/Joshua|Joshua]], "Choose men for us, and go out, fight with Amalek.  Tomorrow I will stand on the top of the hill with [[people/YHVH|God]]'s rod in my hand." ^9

So [[people/Joshua|Joshua]] did as [[people/Moses|Moses]] had told him, and fought with Amalek; and Moses, [[people/Aaron|Aaron]], and [[people/Hur|Hur]] went up to the top of the hill. ^10

It happened, when [[people/Moses|Moses]] held up his hand, that Israel prevailed; and when he let down his hand, Amalek prevailed. ^11

But [[people/Moses|Moses]]' hands were heavy; and they took a stone, and put it under him, and he sat on it.  [[people/Aaron|Aaron]] and [[people/Hur|Hur]] held up his hands, the one on the one side, and the other on the other side. His hands were steady until sunset. ^12

[[people/Joshua|Joshua]] defeated Amalek and his people with the edge of the sword. ^13

Yahweh said to [[people/Moses|Moses]], "Write this for a memorial in a book, and rehearse it in the ears of [[people/Joshua|Joshua]]:  that I will utterly blot out the memory of [[people/Amalek|Amalek]] from under the sky." ^14

[[people/Moses|Moses]] built an altar, and called the name of it Yahweh our Banner.{Hebrew, Yahweh Nissi} ^15

He said, "Yah has sworn:  'Yahweh will have war with [[people/Amalek|Amalek]] from generation to generation.'" ^16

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