---
type: chapter
book: Genesis 
book_id: 1 
chapter: 28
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
## Chapter 28
[[people/Isaac|Isaac]] called [[people/Jacob|Jacob]], blessed him, and commanded him, "You shall not take a wife of the daughters of [[people/Canaan|Canaan]]. ^1

Arise, go to Paddan Aram, to the house of [[people/Bethuel|Bethuel]] your mother's father.  Take a wife from there from the daughters of [[people/Laban|Laban]], your mother's brother. ^2

May [[people/YHVH|God Almighty]] bless you, and make you fruitful, and multiply you, that you may be a company of peoples, ^3

and give you the blessing of [[people/Abram|Abraham]], to you, and to your seed with you, that you may inherit the land where you travel, which [[people/YHVH|God]] gave to Abraham." ^4

[[people/Isaac|Isaac]] sent [[people/Jacob|Jacob]] away.  He went to Paddan Aram to [[people/Laban|Laban]], son of [[people/Bethuel|Bethuel]] the Syrian, [[people/Rebekah|Rebekah]]'s brother, Jacob's and [[people/Esau|Esau]]'s mother. ^5

Now [[people/Esau|Esau]] saw that [[people/Isaac|Isaac]] had blessed [[people/Jacob|Jacob]] and sent him away to Paddan Aram, to take him a wife from there, and that as he blessed him he gave him a charge, saying, "You shall not take a wife of the daughters of [[people/Canaan|Canaan]]," ^6

and that [[people/Jacob|Jacob]] obeyed his father and his mother, and was gone to Paddan Aram. ^7

[[people/Esau|Esau]] saw that the daughters of [[people/Canaan|Canaan]] didn't please [[people/Isaac|Isaac]], his father. ^8

[[people/Esau|Esau]] went to [[people/Ishmael|Ishmael]], and took, besides the wives that he had, [[people/Mahalath|Mahalath]] the daughter of Ishmael, [[people/Abram|Abraham]]'s son, the sister of [[people/Nebaioth|Nebaioth]], to be his wife. ^9

[[people/Jacob|Jacob]] went out from Beersheba, and went toward Haran. ^10

He came to a certain place, and stayed there all night, because the sun had set.  He took one of the stones of the place, and put it under his head, and lay down in that place to sleep. ^11

He dreamed.  Behold, a stairway set upon the earth, and the top of it reached to heaven.  Behold, the angels of [[people/YHVH|God]] ascending and descending on it. ^12

Behold, Yahweh stood above it, and said, "I am Yahweh, the [[people/YHVH|God]] of [[people/Abram|Abraham]] your father, and the God of [[people/Isaac|Isaac]]. The land whereon you lie, to you will I give it, and to your seed. ^13

Your seed will be as the dust of the earth, and you will spread abroad to the west, and to the east, and to the north, and to the south.  In you and in your seed will all the families of the earth be blessed. ^14

Behold, I am with you, and will keep you, wherever you go, and will bring you again into this land.  For I will not leave you, until I have done that which I have spoken of to you." ^15

[[people/Jacob|Jacob]] awakened out of his sleep, and he said, "Surely Yahweh is in this place, and I didn't know it." ^16

He was afraid, and said, "How dreadful is this place! This is none other than [[people/YHVH|God]]'s house, and this is the gate of heaven." ^17

[[people/Jacob|Jacob]] rose up early in the morning, and took the stone that he had put under his head, and set it up for a pillar, and poured oil on the top of it. ^18

He called the name of that place Bethel, but the name of the city was Luz at the first. ^19

[[people/Jacob|Jacob]] vowed a vow, saying, "If [[people/YHVH|God]] will be with me, and will keep me in this way that I go, and will give me bread to eat, and clothing to put on, ^20

so that I come again to my father's house in peace, and Yahweh will be my [[people/YHVH|God]], ^21

then this stone, which I have set up for a pillar, will be [[people/YHVH|God]]'s house.  Of all that you will give me I will surely give the tenth to you." ^22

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