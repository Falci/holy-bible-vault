---
type: chapter
book: Genesis 
book_id: 1 
chapter: 15
verses: 21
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
## Chapter 15
After these things the word of Yahweh came to [[people/Abram|Abram]] in a vision, saying, "Don't be afraid, Abram.  I am your shield, your exceedingly great reward." ^1

[[people/Abram|Abram]] said, "Lord Yahweh, what will you give me, seeing I go childless, and he who will inherit my estate is [[people/Eliezer|Eliezer]] of Damascus?" ^2

[[people/Abram|Abram]] said, "Behold, to me you have given no seed: and, behold, one born in my house is my heir." ^3

Behold, the word of Yahweh came to him, saying, "This man will not be your heir, but he who will come forth out of your own body will be your heir." ^4

Yahweh brought him outside, and said, "Look now toward the sky, and count the stars, if you are able to count them." He said to Abram, "So shall your seed be." ^5

He believed in Yahweh; and he reckoned it to him for righteousness. ^6

He said to him, "I am Yahweh who brought you out of Ur of the Chaldees, to give you this land to inherit it." ^7

He said, "Lord Yahweh, how will I know that I will inherit it?" ^8

He said to him, "Bring me a heifer three years old, a female goat three years old, a ram three years old, a turtledove, and a young pigeon." ^9

He brought him all of these, and divided them in the middle, and laid each half opposite the other; but he didn't divide the birds. ^10

The birds of prey came down on the carcasses, and [[people/Abram|Abram]] drove them away. ^11

When the sun was going down, a deep sleep fell on [[people/Abram|Abram]]. Now terror and great darkness fell on him. ^12

He said to [[people/Abram|Abram]], "Know for sure that your seed will live as foreigners in a land that is not theirs, and will serve them. They will afflict them four hundred years. ^13

I will also judge that nation, whom they will serve. Afterward they will come out with great wealth, ^14

but you will go to your fathers in peace.  You will be buried in a good old age. ^15

In the fourth generation they will come here again, for the iniquity of the Amorite is not yet full." ^16

It came to pass that, when the sun went down, and it was dark, behold, a smoking furnace, and a flaming torch passed between these pieces. ^17

In that day Yahweh made a covenant with [[people/Abram|Abram]], saying, "To your seed I have given this land, from the river of Egypt to the great river, the river Euphrates: ^18

the Kenites, the Kenizzites, the Kadmonites, ^19

the Hittites, the Perizzites, the Rephaim, ^20

the Amorites, the Canaanites, the Girgashites, and the Jebusites." ^21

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