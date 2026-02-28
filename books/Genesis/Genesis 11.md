---
type: chapter
book: Genesis 
book_id: 1 
chapter: 11
verses: 32
---
# Genesis 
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
## Chapter 11
The whole earth was of one language and of one speech. ^1

It happened, as they traveled east, that they found a plain in the land of Shinar, and they lived there. ^2

They said one to another, "Come, let's make bricks, and burn them thoroughly."  They had brick for stone, and they used tar for mortar. ^3

They said, "Come, let's build ourselves a city, and a tower whose top reaches to the sky, and let's make ourselves a name, lest we be scattered abroad on the surface of the whole earth." ^4

Yahweh came down to see the city and the tower, which the children of men built. ^5

Yahweh said, "Behold, they are one people, and they have all one language, and this is what they begin to do. Now nothing will be withheld from them, which they intend to do. ^6

Come, let's go down, and there confuse their language, that they may not understand one another's speech." ^7

So Yahweh scattered them abroad from there on the surface of all the earth.  They stopped building the city. ^8

Therefore the name of it was called Babel, because there Yahweh confused the language of all the earth.  From there, Yahweh scattered them abroad on the surface of all the earth. ^9

This is the history of the generations of [[people/Shem|Shem]].  Shem was one hundred years old and became the father of [[people/Arpachshad|Arpachshad]] two years after the flood. ^10

[[people/Shem|Shem]] lived five hundred years after he became the father of [[people/Arpachshad|Arpachshad]], and became the father of sons and daughters. ^11

[[people/Arpachshad|Arpachshad]] lived thirty-five years and became the father of [[people/Shelah|Shelah]]. ^12

[[people/Arpachshad|Arpachshad]] lived four hundred three years after he became the father of [[people/Shelah|Shelah]], and became the father of sons and daughters. ^13

[[people/Shelah|Shelah]] lived thirty years, and became the father of [[people/Eber|Eber]]: ^14

and [[people/Shelah|Shelah]] lived four hundred three years after he became the father of [[people/Eber|Eber]], and became the father of sons and daughters. ^15

[[people/Eber|Eber]] lived thirty-four years, and became the father of [[people/Peleg|Peleg]]. ^16

[[people/Eber|Eber]] lived four hundred thirty years after he became the father of [[people/Peleg|Peleg]], and became the father of sons and daughters. ^17

[[people/Peleg|Peleg]] lived thirty years, and became the father of [[people/Reu|Reu]]. ^18

[[people/Peleg|Peleg]] lived two hundred nine years after he became the father of [[people/Reu|Reu]], and became the father of sons and daughters. ^19

[[people/Reu|Reu]] lived thirty-two years, and became the father of [[people/Serug|Serug]]. ^20

[[people/Reu|Reu]] lived two hundred seven years after he became the father of [[people/Serug|Serug]], and became the father of sons and daughters. ^21

[[people/Serug|Serug]] lived thirty years, and became the father of [[people/Nahor|Nahor]]. ^22

[[people/Serug|Serug]] lived two hundred years after he became the father of [[people/Nahor|Nahor]], and became the father of sons and daughters. ^23

[[people/Nahor|Nahor]] lived twenty-nine years, and became the father of [[people/Terah|Terah]]. ^24

[[people/Nahor|Nahor]] lived one hundred nineteen years after he became the father of [[people/Terah|Terah]], and became the father of sons and daughters. ^25

[[people/Terah|Terah]] lived seventy years, and became the father of [[people/Abram|Abram]], [[people/Nahor_2|Nahor]], and [[people/Haran|Haran]]. ^26

Now this is the history of the generations of [[people/Terah|Terah]]. Terah became the father of [[people/Abram|Abram]], [[people/Nahor_2|Nahor]], and [[people/Haran|Haran]]. Haran became the father of [[people/Lot|Lot]]. ^27

[[people/Haran|Haran]] died before his father [[people/Terah|Terah]] in the land of his birth, in Ur of the Chaldees. ^28

[[people/Abram|Abram]] and [[people/Nahor_2|Nahor]] took wives.  The name of Abram's wife was [[people/Sarai|Sarai]], and the name of Nahor's wife, [[people/Milcah|Milcah]], the daughter of [[people/Haran|Haran]] who was also the father of [[people/Iscah|Iscah]]. ^29

[[people/Sarai|Sarai]] was barren.  She had no child. ^30

[[people/Terah|Terah]] took [[people/Abram|Abram]] his son, [[people/Lot|Lot]] the son of [[people/Haran|Haran]], his son's son, and [[people/Sarai|Sarai]] his daughter-in-law, his son Abram's wife.  They went forth from Ur of the Chaldees, to go into the land of Canaan. They came to Haran and lived there. ^31

The days of [[people/Terah|Terah]] were two hundred five years. Terah died in Haran. ^32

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