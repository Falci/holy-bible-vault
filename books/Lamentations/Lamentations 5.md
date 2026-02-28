---
type: chapter
book: Lamentations 
book_id: 25 
chapter: 5
verses: 22
---
# Lamentations 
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
Remember, Yahweh, what has come on us:  Look, and see our reproach. ^1

Our inheritance is turned to strangers, Our houses to aliens. ^2

We are orphans and fatherless; Our mothers are as widows. ^3

We have drunken our water for money; Our wood is sold to us. ^4

Our pursuers are on our necks:  We are weary, and have no rest. ^5

We have given the hand to the Egyptians, To the Assyrians, to be satisfied with bread. ^6

Our fathers sinned, and are no more; We have borne their iniquities. ^7

Servants rule over us:  There is none to deliver us out of their hand. ^8

We get our bread at the peril of our lives, Because of the sword of the wilderness. ^9

Our skin is black like an oven, Because of the burning heat of famine. ^10

They ravished the women in Zion, The virgins in the cities of Judah. ^11

Princes were hanged up by their hand:  The faces of elders were not honored. ^12

The young men bare the mill; The children stumbled under the wood. ^13

The elders have ceased from the gate, The young men from their music. ^14

The joy of our heart is ceased; Our dance is turned into mourning. ^15

The crown is fallen from our head:  Woe to us! for we have sinned. ^16

For this our heart is faint; For these things our eyes are dim; ^17

For the mountain of Zion, which is desolate:  The foxes walk on it. ^18

You, Yahweh, abide forever; Your throne is from generation to generation. ^19

Why do you forget us forever, [And] forsake us so long time? ^20

Turn you us to you, Yahweh, and we shall be turned; Renew our days as of old. ^21

But you have utterly rejected us; You are very angry against us. ^22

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