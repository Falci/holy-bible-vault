---
type: chapter
book: Genesis 
book_id: 1 
chapter: 22
verses: 24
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
## Chapter 22
It happened after these things, that [[people/YHVH|God]] tested [[people/Abram|Abraham]], and said to him, "Abraham!"  He said, "Here I am." ^1

He said, "Now take your son, your only son, whom you love, even [[people/Isaac|Isaac]], and go into the land of Moriah.  Offer him there for a burnt offering on one of the mountains which I will tell you of." ^2

[[people/Abram|Abraham]] rose early in the morning, and saddled his donkey, and took two of his young men with him, and [[people/Isaac|Isaac]] his son. He split the wood for the burnt offering, and rose up, and went to the place of which [[people/YHVH|God]] had told him. ^3

On the third day [[people/Abram|Abraham]] lifted up his eyes, and saw the place far off. ^4

[[people/Abram|Abraham]] said to his young men, "Stay here with the donkey. The boy and I will go yonder.  We will worship, and come back to you." ^5

[[people/Abram|Abraham]] took the wood of the burnt offering and laid it on [[people/Isaac|Isaac]] his son.  He took in his hand the fire and the knife. They both went together. ^6

[[people/Isaac|Isaac]] spoke to [[people/Abram|Abraham]] his father, and said, "My father?" He said, "Here I am, my son."  He said, "Here is the fire and the wood, but where is the lamb for a burnt offering?" ^7

[[people/Abram|Abraham]] said, "[[people/YHVH|God]] will provide himself the lamb for a burnt offering, my son."  So they both went together. ^8

They came to the place which [[people/YHVH|God]] had told him of. [[people/Abram|Abraham]] built the altar there, and laid the wood in order, bound [[people/Isaac|Isaac]] his son, and laid him on the altar, on the wood. ^9

[[people/Abram|Abraham]] stretched forth his hand, and took the knife to kill his son. ^10

The angel of Yahweh called to him out of the sky, and said, "[[people/Abram|Abraham]], Abraham!"  He said, "Here I am." ^11

He said, "Don't lay your hand on the boy, neither do anything to him. For now I know that you fear [[people/YHVH|God]], seeing you have not withheld your son, your only son, from me." ^12

[[people/Abram|Abraham]] lifted up his eyes, and looked, and saw that behind him was a ram caught in the thicket by his horns. Abraham went and took the ram, and offered him up for a burnt offering instead of his son. ^13

[[people/Abram|Abraham]] called the name of that place Yahweh Will Provide{or, Yahweh-Jireh, or, Yahweh-Seeing}. As it is said to this day, "On Yahweh's mountain, it will be provided." ^14

The angel of Yahweh called to [[people/Abram|Abraham]] a second time out of the sky, ^15

and said, "I have sworn by myself, says Yahweh, because you have done this thing, and have not withheld your son, your only son, ^16

that I will bless you greatly, and I will multiply your seed greatly like the stars of the heavens, and like the sand which is on the seashore.  Your seed will possess the gate of his enemies. ^17

In your seed will all the nations of the earth be blessed, because you have obeyed my voice." ^18

So [[people/Abram|Abraham]] returned to his young men, and they rose up and went together to Beersheba.  Abraham lived at Beersheba. ^19

It happened after these things, that it was told [[people/Abram|Abraham]], saying, "Behold, [[people/Milcah|Milcah]], she also has borne children to your brother [[people/Nahor_2|Nahor]]: ^20

[[people/Uz_2|Uz]] his firstborn, [[people/Buz|Buz]] his brother, [[people/Kemuel|Kemuel]] the father of [[people/Aram_2|Aram]], ^21

[[people/Chesed|Chesed]], [[people/Hazo|Hazo]], [[people/Pildash|Pildash]], [[people/Jidlaph|Jidlaph]], and [[people/Bethuel|Bethuel]]." ^22

[[people/Bethuel|Bethuel]] became the father of [[people/Rebekah|Rebekah]].  These eight [[people/Milcah|Milcah]] bore to [[people/Nahor_2|Nahor]], [[people/Abram|Abraham]]'s brother. ^23

His concubine, whose name was [[people/Reumah|Reumah]], also bore [[people/Tebah|Tebah]], [[people/Gaham|Gaham]], [[people/Tahash|Tahash]], and [[people/Maacah|Maacah]]. ^24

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