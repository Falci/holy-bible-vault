---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 45
verses: 25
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
## Chapter 45
Thus says Yahweh to his anointed, to [[people/Cyrus|Cyrus]], whose right hand I have held, to subdue nations before him, and strip kings of their armor; to open the doors before him, and the gates shall not be shut: ^1

"I will go before you, and make the rough places smooth. I will break the doors of brass in pieces, and cut apart the bars of iron. ^2

I will give you the treasures of darkness, and hidden riches of secret places, that you may know that it is I, Yahweh, who call you by your name, even the [[people/YHVH|God of Israel]]. ^3

For Jacob my servant's sake, and Israel my chosen, I have called you by your name.  I have surnamed you, though you have not known me. ^4

I am Yahweh, and there is none else.  Besides me, there is no [[people/YHVH|God]]. I will strengthen{or, equip} you, though you have not known me; ^5

that they may know from the rising of the sun, and from the west, that there is none besides me.  I am Yahweh, and there is no one else. ^6

I form the light, and create darkness.  I make peace, and create calamity.  I am Yahweh, who does all these things. ^7

Distil, you heavens, from above, and let the skies pour down righteousness.  Let the earth open, that it may bring forth salvation, and let it cause righteousness to spring up with it.  I, Yahweh, have created it. ^8

Woe to him who strives with his [[people/YHVH|Maker]]--a clay pot among the clay pots of the earth!  Shall the clay ask him who fashions it, 'What are you making?' or your work, 'He has no hands?' ^9

Woe to him who says to a father, 'What have you become the father of?' or to a mother, 'To what have you given birth?'" ^10

Thus says Yahweh, the [[people/YHVH|Holy One of Israel]], and his [[people/YHVH|Maker]]:  "You ask me about the things that are to come, concerning my sons, and you command me concerning the work of my hands! ^11

I have made the earth, and created man on it:  I, even my hands, have stretched out the heavens; and all their army have I commanded. ^12

I have raised him up in righteousness, and I will make straight all his ways:  he shall build my city, and he shall let my exiles go free, not for price nor reward, says Yahweh of Armies. ^13

Thus says Yahweh:  "The labor of Egypt, and the merchandise of Ethiopia, and the Sabeans, men of stature, shall come over to you, and they shall be yours.  They shall go after you. In chains they shall come over; and they shall fall down to you. They shall make supplication to you:  'Surely [[people/YHVH|God]] is in you; and there is none else, there is no other god. ^14

Most certainly you are a God who hid yourself, [[people/YHVH|God of Israel]], the [[people/YHVH|Savior]].'" ^15

They shall be disappointed, yes, confounded, all of them; they shall go into confusion together who are makers of idols. ^16

[But] Israel shall be saved by Yahweh with an everlasting salvation: you shall not be disappointed nor confounded world without end. ^17

For thus says Yahweh who created the heavens, the [[people/YHVH|God]] who formed the earth and made it, who established it and didn't create it a waste, who formed it to be inhabited: I am Yahweh; and there is no one else. ^18

I have not spoken in secret, in a place of the land of darkness; I didn't say to the seed of [[people/Jacob|Jacob]], Seek you me in vain: I, Yahweh, speak righteousness, I declare things that are right. ^19

Assemble yourselves and come; draw near together, you who have escaped from the nations:  they have no knowledge who carry the wood of their engraved image, and pray to a god that can't save. ^20

Declare you, and bring [it] forth; yes, let them take counsel together:  who has shown this from ancient time? who has declared it of old?  Haven't I, Yahweh? and there is no [[people/YHVH|God]] else besides me, a just God and a [[people/YHVH|Savior]]; there is no one besides me. ^21

Look to me, and be you saved, all the ends of the earth; for I am [[people/YHVH|God]], and there is none else. ^22

By myself have I sworn, the word is gone forth from my mouth [in] righteousness, and shall not return, that to me every knee shall bow, every tongue shall swear. ^23

Only in Yahweh, it is said of me, is righteousness and strength; even to him shall men come; and all those who were incensed against him shall be disappointed. ^24

In Yahweh shall all the seed of [[people/Jacob|Israel]] be justified, and shall glory. ^25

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