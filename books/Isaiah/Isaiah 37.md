---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 37
verses: 38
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
## Chapter 37
It happened, when king Hezekiah heard it, that he tore his clothes, covered himself with sackcloth, and went into Yahweh's house. ^1

He sent [[people/Eliakim|Eliakim]], who was over the household, and [[people/Shebnah|Shebna]] the scribe, and the elders of the priests, covered with sackcloth, to [[people/Isaiah|Isaiah]] the prophet, the son of [[people/Amoz|Amoz]]. ^2

They said to him, "Thus says [[people/Hezekiah|Hezekiah]], 'This day is a day of trouble, and of rebuke, and of rejection; for the children have come to the birth, and there is no strength to bring forth. ^3

It may be Yahweh your God will hear the words of [[people/Rabshakeh|Rabshakeh]], whom the king of Assyria his master has sent to defy the living God, and will rebuke the words which Yahweh your God has heard. Therefore lift up your prayer for the remnant that is left.'" ^4

So the servants of king Hezekiah came to [[people/Isaiah|Isaiah]]. ^5

[[people/Isaiah|Isaiah]] said to them, "Tell your master, 'Thus says Yahweh, "Don't be afraid of the words that you have heard, with which the servants of the king of Assyria have blasphemed me. ^6

Behold, I will put a spirit in him and he will hear news, and will return to his own land.  I will cause him to fall by the sword in his own land."'" ^7

So [[people/Rabshakeh|Rabshakeh]] returned, and found the king of Assyria warring against Libnah, for he had heard that he was departed from Lachish. ^8

He heard news concerning [[people/Tirhakah|Tirhakah]] king of Ethiopia, "He has come out to fight against you."  When he heard it, he sent messengers to [[people/Hezekiah|Hezekiah]], saying, ^9

"Thus shall you speak to [[people/Hezekiah|Hezekiah]] king of Judah, saying, 'Don't let your [[people/YHVH|God]] in whom you trust deceive you, saying, "Jerusalem won't be given into the hand of the king of Assyria." ^10

Behold, you have heard what the kings of Assyria have done to all lands, by destroying them utterly. Shall you be delivered? ^11

Have the gods of the nations delivered them, which my fathers have destroyed, Gozan, Haran, Rezeph, and the children of Eden who were in Telassar? ^12

Where is the king of Hamath, and the king of Arpad, and the king of the city of Sepharvaim, of Hena, and Ivvah?'" ^13

[[people/Hezekiah|Hezekiah]] received the letter from the hand of the messengers and read it.  Then Hezekiah went up to Yahweh's house, and spread it before Yahweh. ^14

[[people/Hezekiah|Hezekiah]] prayed to Yahweh, saying, ^15

"Yahweh of Armies, the [[people/YHVH|God]] of Israel, who is enthroned among the cherubim, you are the God, even you alone, of all the kingdoms of the earth.  You have made heaven and earth. ^16

Turn your ear, Yahweh, and hear.  Open your eyes, Yahweh, and behold. Hear all of the words of [[people/Sennacherib|Sennacherib]], who has sent to defy the living God. ^17

Truly, Yahweh, the kings of Assyria have destroyed all the countries and their land, ^18

and have cast their gods into the fire; for they were no gods, but the work of men's hands, wood and stone; therefore they have destroyed them. ^19

Now therefore, Yahweh our [[people/YHVH|God]], save us from his hand, that all the kingdoms of the earth may know that you are Yahweh, even you only." ^20

Then [[people/Isaiah|Isaiah]] the son of [[people/Amoz|Amoz]] sent to [[people/Hezekiah|Hezekiah]], saying, "Thus says Yahweh, the God of Israel, 'Because you have prayed to me against [[people/Sennacherib|Sennacherib]] king of Assyria, ^21

this is the word which Yahweh has spoken concerning him. The virgin daughter of Zion has despised you and ridiculed you. The daughter of Jerusalem has shaken her head at you. ^22

Whom have you defied and blasphemed?  Against whom have you exalted your voice and lifted up your eyes on high? Against the [[people/YHVH|Holy One of Israel]]. ^23

By your servants, have you defied the [[people/YHVH|Lord]], and have said, "With the multitude of my chariots I have come up to the height of the mountains, to the innermost parts of Lebanon. I will cut down its tall cedars and its choice fir trees. I will enter into its farthest height, the forest of its fruitful field. ^24

I have dug and drunk water, and with the sole of my feet I will dry up all the rivers of Egypt." ^25

Have you not heard how I have done it long ago, and formed it in ancient times?  Now I have brought it to pass, that it should be yours to destroy fortified cities, turning them into ruinous heaps. ^26

Therefore their inhabitants had little power.  They were dismayed and confounded.  They were like the grass of the field, and like the green herb, like the grass on the housetops, and like a field before its crop has grown. ^27

But I know your sitting down, your going out, your coming in, and your raging against me. ^28

Because of your raging against me, and because your arrogance has come up into my ears, therefore will I put my hook in your nose and my bridle in your lips, and I will turn you back by the way by which you came. ^29

This shall be the sign to you.  You will eat this year that which grows of itself, and in the second year that which springs from the same; and in the third year sow and reap and plant vineyards, and eat their fruit. ^30

The remnant that is escaped of the house of [[people/Judah|Judah]] will again take root downward, and bear fruit upward. ^31

For out of Jerusalem a remnant will go forth, and survivors will escape from Mount Zion.  The zeal of Yahweh of Armies will perform this.' ^32

Therefore thus says Yahweh concerning the king of Assyria, 'He will not come to this city, nor shoot an arrow there, neither will he come before it with shield, nor cast up a mound against it. ^33

By the way that he came, by the same he shall return, and he shall not come to this city,' says Yahweh. ^34

'For I will defend this city to save it, for my own sake, and for my servant David's sake.'" ^35

The angel of Yahweh went out and struck one hundred and eighty-five thousand men in the camp of the Assyrians. When men arose early in the morning, behold, these were all dead bodies. ^36

So [[people/Sennacherib|Sennacherib]] king of Assyria departed, went away, returned to Nineveh, and stayed there. ^37

It happened, as he was worshipping in the house of Nisroch his god, that [[people/Adrammelech|Adrammelech]] and [[people/Sharezer|Sharezer]] his sons struck him with the sword; and they escaped into the land of Ararat. Esar Haddon his son reigned in his place. ^38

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