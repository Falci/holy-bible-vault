---
type: chapter
book: Exodus 
book_id: 2 
chapter: 20
verses: 26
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
## Chapter 20
[[people/YHVH|God]]{After "God," the Hebrew has the two letters "Aleph Tav" (the first and last letters of the Hebrew alphabet), not as a word, but as a grammatical marker.} spoke all these words, saying, ^1

"I am Yahweh your God, who brought you out of the land of Egypt, out of the house of bondage. ^2

You shall have no other gods before me. ^3

"You shall not make for yourselves an idol, nor any image of anything that is in the heavens above, or that is in the earth beneath, or that is in the water under the earth: ^4

you shall not bow yourself down to them, nor serve them, for I, Yahweh your [[people/YHVH|God]], am a jealous God, visiting the iniquity of the fathers on the children, on the third and on the fourth generation of those who hate me, ^5

and showing loving kindness to thousands of those who love me and keep my commandments. ^6

"You shall not take the name of Yahweh your God in vain, for Yahweh will not hold him guiltless who takes his name in vain. ^7

"Remember the Sabbath day, to keep it holy. ^8

You shall labor six days, and do all your work, ^9

but the seventh day is a Sabbath to Yahweh your God. You shall not do any work in it, you, nor your son, nor your daughter, your male servant, nor your female servant, nor your livestock, nor your stranger who is within your gates; ^10

for in six days Yahweh made heaven and earth, the sea, and all that is in them, and rested the seventh day; therefore Yahweh blessed the Sabbath day, and made it holy. ^11

"Honor your father and your mother, that your days may be long in the land which Yahweh your God gives you. ^12

"You shall not murder. ^13

"You shall not commit adultery. ^14

"You shall not steal. ^15

"You shall not give false testimony against your neighbor. ^16

"You shall not covet your neighbor's house.  You shall not covet your neighbor's wife, nor his male servant, nor his female servant, nor his ox, nor his donkey, nor anything that is your neighbor's." ^17

All the people perceived the thunderings, the lightnings, the sound of the trumpet, and the mountain smoking. When the people saw it, they trembled, and stayed at a distance. ^18

They said to [[people/Moses|Moses]], "Speak with us yourself, and we will listen; but don't let [[people/YHVH|God]] speak with us, lest we die." ^19

[[people/Moses|Moses]] said to the people, "Don't be afraid, for [[people/YHVH|God]] has come to test you, and that his fear may be before you, that you won't sin." ^20

The people stayed at a distance, and [[people/Moses|Moses]] drew near to the thick darkness where [[people/YHVH|God]] was. ^21

Yahweh said to [[people/Moses|Moses]], "This is what you shall tell the children of [[people/Jacob|Israel]]:  'You yourselves have seen that I have talked with you from heaven. ^22

You shall most certainly not make alongside of me gods of silver, or gods of gold for yourselves. ^23

You shall make an altar of earth for me, and shall sacrifice on it your burnt offerings and your peace offerings, your sheep and your oxen.  In every place where I record my name I will come to you and I will bless you. ^24

If you make me an altar of stone, you shall not build it of hewn stones; for if you lift up your tool on it, you have polluted it. ^25

Neither shall you go up by steps to my altar, that your nakedness may not be exposed to it.' ^26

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