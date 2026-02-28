---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 14
verses: 32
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
## Chapter 14
For Yahweh will have compassion on [[people/Jacob|Jacob]], and will yet choose Israel, and set them in their own land. The foreigner will join himself with them, and they will unite with the house of Jacob. ^1

The peoples will take them, and bring them to their place. The house of Israel will possess them in Yahweh's land for servants and for handmaids.  They will take as captives those whose captives they were; and they shall rule over their oppressors. ^2

It will happen in the day that Yahweh will give you rest from your sorrow, from your trouble, and from the hard service in which you were made to serve, ^3

that you will take up this parable against the king of Babylon, and say, "How the oppressor has ceased! The golden city has ceased!" ^4

Yahweh has broken the staff of the wicked, the scepter of the rulers, ^5

who struck the peoples in wrath with a continual stroke, who ruled the nations in anger, with a persecution that none restrained. ^6

The whole earth is at rest, and is quiet.  They break out song. ^7

Yes, the fir trees rejoice with you, with the cedars of Lebanon, saying, "Since you are humbled, no lumberjack has come up against us." ^8

Sheol from beneath has moved for you to meet you at your coming. It stirs up the dead for you, even all the rulers of the earth. It has raised up from their thrones all the kings of the nations. ^9

They all will answer and ask you, "Have you also become as weak as we are?  Have you become like us?" ^10

Your pomp is brought down to Sheol, with the sound of your stringed instruments.  Maggots are spread out under you, and worms cover you. ^11

How you have fallen from heaven, morning star, son of the dawn! How you are cut down to the ground, who laid the nations low! ^12

You said in your heart, "I will ascend into heaven! I will exalt my throne above the stars of [[people/YHVH|God]]!  I will sit on the mountain of assembly, in the far north! ^13

I will ascend above the heights of the clouds!  I will make myself like [[people/YHVH|the Most High]]!" ^14

Yet you shall be brought down to Sheol, to the depths of the pit. ^15

Those who see you will stare at you.  They will ponder you, saying, "Is this the man who made the earth to tremble, who shook kingdoms; ^16

who made the world like a wilderness, and overthrew its cities; who didn't release his prisoners to their home?" ^17

All the kings of the nations, sleep in glory, everyone in his own house. ^18

But you are cast away from your tomb like an abominable branch, clothed with the slain, who are thrust through with the sword, who go down to the stones of the pit; like a dead body trodden under foot. ^19

You will not join them in burial, because you have destroyed your land.  You have killed your people.  The seed of evil-doers will not be named forever. ^20

Prepare for slaughter of his children because of the iniquity of their fathers, that they not rise up and possess the earth, and fill the surface of the world with cities. ^21

"I will rise up against them," says Yahweh of Armies, "and cut off from Babylon name and remnant, and son and son's son," says Yahweh. ^22

"I will also make it a possession for the porcupine, and pools of water.  I will sweep it with the broom of destruction," says Yahweh of Armies. ^23

Yahweh of Armies has sworn, saying, "Surely, as I have thought, so shall it happen; and as I have purposed, so shall it stand: ^24

that I will break the Assyrian in my land, and tread him under foot on my mountains.  Then his yoke will leave them, and his burden leave their shoulders. ^25

This is the plan that is determined for the whole earth. This is the hand that is stretched out over all the nations. ^26

For Yahweh of Armies has planned, and who can stop it? His hand is stretched out, and who can turn it back?" ^27

This burden was in the year that king Ahaz died. ^28

Don't rejoice, O Philistia, all of you, because the rod that struck you is broken; for out of the serpent's root an adder will emerge, and his fruit will be a fiery flying serpent. ^29

The firstborn of the poor will eat, and the needy will lie down in safety; and I will kill your root with famine, and your remnant will be killed. ^30

Howl, gate!  Cry, city!  You are melted away, Philistia, all of you; for smoke comes out of the north, and there is no straggler in his ranks. ^31

What will they answer the messengers of the nation? That Yahweh has founded Zion, and in her the afflicted of his people will take refuge. ^32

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