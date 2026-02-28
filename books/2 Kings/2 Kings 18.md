---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 18
verses: 37
---
# 2 Kings 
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
## Chapter 18
Now it happened in the third year of [[people/Hoshea|Hoshea]] son of [[people/Elah_3|Elah]] king of Israel, that [[people/Hezekiah|Hezekiah]] the son of [[people/Ahaz|Ahaz]] king of Judah began to reign. ^1

He was twenty-five years old when he began to reign; and he reigned twenty-nine years in Jerusalem: and his mother's name was [[people/Abi|Abi]] the daughter of [[people/Zechariah_2|Zechariah]]. ^2

He did that which was right in the eyes of Yahweh, according to all that [[people/David|David]] his father had done. ^3

He removed the high places, and broke the pillars, and cut down the Asherah:  and he broke in pieces the bronze serpent that [[people/Moses|Moses]] had made; for to those days the children of [[people/Jacob|Israel]] did burn incense to it; and he called it Nehushtan. ^4

He trusted in Yahweh, the God of Israel; so that after him was none like him among all the kings of Judah, nor [among them] that were before him. ^5

For he joined with Yahweh; he didn't depart from following him, but kept his commandments, which Yahweh commanded [[people/Moses|Moses]]. ^6

Yahweh was with him; wherever he went forth he prospered: and he rebelled against the king of Assyria, and didn't serve him. ^7

He struck the Philistines to Gaza and the borders of it, from the tower of the watchmen to the fortified city. ^8

It happened in the fourth year of king Hezekiah, which was the seventh year of [[people/Hoshea|Hoshea]] son of [[people/Elah_3|Elah]] king of Israel, that [[people/Shalmaneser|Shalmaneser]] king of Assyria came up against Samaria, and besieged it. ^9

At the end of three years they took it:  in the sixth year of [[people/Hezekiah|Hezekiah]], which was the ninth year of [[people/Hoshea|Hoshea]] king of Israel, Samaria was taken. ^10

The king of Assyria carried Israel away to Assyria, and put them in Halah, and on the Habor, the river of Gozan, and in the cities of the Medes, ^11

because they didn't obey the voice of Yahweh their God, but transgressed his covenant, even all that [[people/Moses|Moses]] the servant of Yahweh commanded, and would not hear it, nor do it. ^12

Now in the fourteenth year of king Hezekiah did [[people/Sennacherib|Sennacherib]] king of Assyria come up against all the fortified cities of Judah, and took them. ^13

[[people/Hezekiah|Hezekiah]] king of Judah sent to the king of Assyria to Lachish, saying, I have offended; return from me: that which you put on me will I bear.  The king of Assyria appointed to Hezekiah king of Judah three hundred talents of silver and thirty talents of gold. ^14

[[people/Hezekiah|Hezekiah]] gave [him] all the silver that was found in the house of Yahweh, and in the treasures of the king's house. ^15

At that time did [[people/Hezekiah|Hezekiah]] cut off [the gold from] the doors of the temple of Yahweh, and [from] the pillars which Hezekiah king of Judah had overlaid, and gave it to the king of Assyria. ^16

The king of Assyria sent [[people/Tartan|Tartan]] and Rabsaris and [[people/Rabshakeh|Rabshakeh]] from Lachish to king Hezekiah with a great army to Jerusalem. They went up and came to Jerusalem.  When they were come up, they came and stood by the conduit of the upper pool, which is in the highway of the fuller's field. ^17

When they had called to the king, there came out to them [[people/Eliakim|Eliakim]] the son of [[people/Hilkiah|Hilkiah]], who was over the household, and [[people/Shebnah|Shebnah]] the scribe, and [[people/Joah|Joah]] the son of [[people/Asaph|Asaph]] the recorder. ^18

[[people/Rabshakeh|Rabshakeh]] said to them, Say you now to [[people/Hezekiah|Hezekiah]], Thus says the great king, the king of Assyria, What confidence is this in which you trust? ^19

You say (but they are but vain words), [There is] counsel and strength for the war.  Now on whom do you trust, that you have rebelled against me? ^20

Now, behold, you trust on the staff of this bruised reed, even on Egypt; whereon if a man lean, it will go into his hand, and pierce it:  so is [[people/So|Pharaoh]] king of Egypt to all who trust on him. ^21

But if you tell me, We trust in Yahweh our God; isn't that he whose high places and whose altars [[people/Hezekiah|Hezekiah]] has taken away, and has said to Judah and to Jerusalem, You shall worship before this altar in Jerusalem? ^22

Now therefore, Please give pledges to my master the king of Assyria, and I will give you two thousand horses, if you are able on your part to set riders on them. ^23

How then can you turn away the face of one captain of the least of my master's servants, and put your trust on Egypt for chariots and for horsemen? ^24

Am I now come up without Yahweh against this place to destroy it? Yahweh said to me, Go up against this land, and destroy it. ^25

Then said [[people/Eliakim|Eliakim]] the son of [[people/Hilkiah|Hilkiah]], and [[people/Shebnah|Shebnah]], and [[people/Joah|Joah]], to [[people/Rabshakeh|Rabshakeh]], Please speak to your servants in the Syrian language; for we understand it:  and don't speak with us in the Jews' language, in the ears of the people who are on the wall. ^26

But [[people/Rabshakeh|Rabshakeh]] said to them, Has my master sent me to your master, and to you, to speak these words?  Hasn't he sent me to the men who sit on the wall, to eat their own dung, and to drink their own water with you? ^27

Then [[people/Rabshakeh|Rabshakeh]] stood, and cried with a loud voice in the Jews' language, and spoke, saying, Hear you the word of the great king, the king of Assyria. ^28

Thus says the king, Don't let [[people/Hezekiah|Hezekiah]] deceive you; for he will not be able to deliver you out of his hand: ^29

neither let [[people/Hezekiah|Hezekiah]] make you trust in Yahweh, saying, Yahweh will surely deliver us, and this city shall not be given into the hand of the king of Assyria. ^30

Don't listen to [[people/Hezekiah|Hezekiah]]:  for thus says the king of Assyria, Make your peace with me, and come out to me; and eat you everyone of his vine, and everyone of his fig tree, and everyone drink the waters of his own cistern; ^31

Until I come and take you away to a land like your own land, a land of grain and new wine, a land of bread and vineyards, a land of olive trees and of honey, that you may live, and not die: and don't listen to [[people/Hezekiah|Hezekiah]], when he persuades you, saying, Yahweh will deliver us. ^32

Has any of the gods of the nations ever delivered his land out of the hand of the king of Assyria? ^33

Where are the gods of Hamath, and of Arpad? where are the gods of Sepharvaim, of Hena, and Ivvah? have they delivered Samaria out of my hand? ^34

Who are they among all the gods of the countries, that have delivered their country out of my hand, that Yahweh should deliver Jerusalem out of my hand? ^35

But the people held their peace, and answered him not a word; for the king's commandment was, saying, Don't answer him. ^36

Then came [[people/Eliakim|Eliakim]] the son of [[people/Hilkiah|Hilkiah]], who was over the household, and [[people/Shebnah|Shebna]] the scribe, and [[people/Joah|Joah]] the son of [[people/Asaph|Asaph]] the recorder, to [[people/Hezekiah|Hezekiah]] with their clothes torn, and told him the words of [[people/Rabshakeh|Rabshakeh]]. ^37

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