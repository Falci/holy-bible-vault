---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 41
verses: 29
---
# Isaiah 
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
## Chapter 41
"Keep silent before me, islands, and let the peoples renew their strength.  Let them come near, then let them speak. Let's meet together for judgment. ^1

Who has raised up one from the east?  Whom called him to his foot in righteousness?  He hands over nations to him, and makes him rule over kings.  He gives them like the dust to his sword, like the driven stubble to his bow. ^2

He pursues them, and passes by safely, Even by a way that he had not gone with his feet. ^3

Who has worked and done it, calling the generations from the beginning?  I, Yahweh, the first, and with the last, I am he." ^4

The islands have seen, and fear.  The ends of the earth tremble. They approach, and come. ^5

Everyone helps his neighbor.  They say to their brothers, "Be strong!" ^6

So the carpenter encourages the goldsmith.  He who smoothes with the hammer encourages him who strikes the anvil, saying of the soldering, "It is good;" and he fastens it with nails, that it might not totter. ^7

"But you, Israel, my servant, [[people/Jacob|Jacob]] whom I have chosen, the seed of Abraham my friend, ^8

You whom I have taken hold of from the ends of the earth, and called from its corners, and said to you, 'You are my servant, I have chosen you and not cast you away;' ^9

Don't you be afraid, for I am with you.  Don't be dismayed, for I am your [[people/YHVH|God]].  I will strengthen you.  Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness. ^10

Behold, all those who are incensed against you will be disappointed and confounded.  Those who strive with you will be like nothing, and shall perish. ^11

You will seek them, and won't find them, even those who contend with you.  Those who war against you will be as nothing, as a non-existent thing. ^12

For I, Yahweh your God, will hold your right hand, saying to you, 'Don't be afraid.  I will help you.' ^13

Don't be afraid, you worm [[people/Jacob|Jacob]], and you men of [[people/Jacob|Israel]]. I will help you," says Yahweh, "and your [[people/YHVH|Redeemer]] is the [[people/YHVH|Holy One of Israel]]. ^14

Behold, I have made you into a new sharp threshing instrument with teeth.  You will thresh the mountains, and beat them small, and will make the hills like chaff. ^15

You will winnow them, and the wind will carry them away, and the whirlwind will scatter them.  You will rejoice in Yahweh. You will glory in the [[people/YHVH|Holy One of Israel]]. ^16

The poor and needy seek water, and there is none. Their tongue fails for thirst.  I, Yahweh, will answer them. I, the [[people/YHVH|God of Israel]], will not forsake them. ^17

I will open rivers on the bare heights, and springs in the midst of the valleys.  I will make the wilderness a pool of water, and the dry land springs of water. ^18

I will put cedar, acacia, myrtle, and oil trees in the wilderness. I will set fir trees, pine, and box trees together in the desert; ^19

that they may see, know, consider, and understand together, that the hand of Yahweh has done this, and the [[people/YHVH|Holy One of Israel]] has created it. ^20

Produce your cause," says Yahweh.  "Bring forth your strong reasons," says the [[people/YHVH|King of Jacob]]. ^21

"Let them announce, and declare to us what shall happen. Declare the former things, what they are, that we may consider them, and know the latter end of them; or show us things to come. ^22

Declare the things that are to come hereafter, that we may know that you are gods.  Yes, do good, or do evil, that we may be dismayed, and see it together. ^23

Behold, you are of nothing, and your work is of nothing. He who chooses you is an abomination. ^24

"I have raised up one from the north, and he has come; from the rising of the sun, one who calls on my name; and he shall come on rulers as on mortar, and as the potter treads clay. ^25

Who has declared it from the beginning, that we may know? And before, that we may say, 'He is right?'  Surely, there is no one who declares.  Surely, there is no one who shows. Surely, there is no one who hears your words. ^26

I am the first to say to Zion, 'Behold, look at them;' and I will give one who brings good news to Jerusalem. ^27

When I look, there is no man; even among them there is no counselor who, when I ask of them, can answer a word. ^28

Behold, all of them, their works are vanity and nothing. Their molten images are wind and confusion. ^29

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