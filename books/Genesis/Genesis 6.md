---
type: chapter
book: Genesis 
book_id: 1 
chapter: 6
verses: 22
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
## Chapter 6
It happened, when men began to multiply on the surface of the ground, and daughters were born to them, ^1

that [[people/YHVH|God]]'s sons saw that men's daughters were beautiful, and they took for themselves wives of all that they chose. ^2

Yahweh said, "My Spirit will not strive with man forever, because he also is flesh; yet will his days be one hundred twenty years." ^3

The Nephilim were in the earth in those days, and also after that, when [[people/YHVH|God]]'s sons came in to men's daughters. They bore children to them.  Those were the mighty men who were of old, men of renown. ^4

Yahweh saw that the wickedness of man was great in the earth, and that every imagination of the thoughts of his heart was only evil continually. ^5

Yahweh was sorry that he had made man on the earth, and it grieved him in his heart. ^6

Yahweh said, "I will destroy man whom I have created from the surface of the ground; man, along with animals, creeping things, and birds of the sky; for I am sorry that I have made them." ^7

But [[people/Noah|Noah]] found favor in Yahweh's eyes. ^8

This is the history of the generations of [[people/Noah|Noah]].  Noah was a righteous man, blameless among the people of his time. Noah walked with [[people/YHVH|God]]. ^9

[[people/Noah|Noah]] became the father of three sons:  [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]]. ^10

The earth was corrupt before [[people/YHVH|God]], and the earth was filled with violence. ^11

[[people/YHVH|God]] saw the earth, and saw that it was corrupt, for all flesh had corrupted their way on the earth. ^12

[[people/YHVH|God]] said to [[people/Noah|Noah]], "The end of all flesh has come before me, for the earth is filled with violence through them. Behold, I will destroy them with the earth. ^13

Make a ship of gopher wood.  You shall make rooms in the ship, and shall seal it inside and outside with pitch. ^14

This is how you shall make it.  The length of the ship will be three hundred cubits, the breadth of it fifty cubits, and the height of it thirty cubits. ^15

You shall make a roof in the ship, and to a cubit shall you finish it upward.  You shall set the door of the ship in its side. You shall make it with lower, second, and third levels. ^16

I, even I, do bring the flood of waters on this earth, to destroy all flesh having the breath of life from under the sky. Everything that is in the earth will die. ^17

But I will establish my covenant with you.  You shall come into the ship, you, your sons, your wife, and your sons' wives with you. ^18

Of every living thing of all flesh, you shall bring two of every sort into the ship, to keep them alive with you. They shall be male and female. ^19

Of the birds after their kind, of the livestock after their kind, of every creeping thing of the ground after its kind, two of every sort shall come to you, to keep them alive. ^20

Take with you of all food that is eaten, and gather it to you; and it will be for food for you, and for them." ^21

Thus [[people/Noah|Noah]] did.  According to all that [[people/YHVH|God]] commanded him, so he did. ^22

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