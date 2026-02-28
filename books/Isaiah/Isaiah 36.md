---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 36
verses: 22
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
## Chapter 36
Now it happened in the fourteenth year of king Hezekiah, that [[people/Sennacherib|Sennacherib]] king of Assyria attacked all of the fortified cities of Judah, and captured them. ^1

The king of Assyria sent [[people/Rabshakeh|Rabshakeh]] from Lachish to Jerusalem to king Hezekiah with a large army.  He stood by the aqueduct from the upper pool in the fuller's field highway. ^2

Then [[people/Eliakim|Eliakim]] the son of [[people/Hilkiah|Hilkiah]], who was over the household, and [[people/Shebnah|Shebna]] the scribe, and [[people/Joah|Joah]], the son of [[people/Asaph|Asaph]], the recorder came out to him. ^3

[[people/Rabshakeh|Rabshakeh]] said to them, "Now tell [[people/Hezekiah|Hezekiah]], 'Thus says the great king, the king of Assyria, "What confidence is this in which you trust? ^4

I say that your counsel and strength for the war are only vain words. Now in whom do you trust, that you have rebelled against me? ^5

Behold, you trust in the staff of this bruised reed, even in Egypt, which if a man leans on it, it will go into his hand and pierce it. So is [[people/Pharaoh_7|Pharaoh]] king of Egypt to all who trust in him. ^6

But if you tell me, 'We trust in Yahweh our God,' isn't that he whose high places and whose altars [[people/Hezekiah|Hezekiah]] has taken away, and has said to Judah and to Jerusalem, 'You shall worship before this altar?'" ^7

Now therefore, please make a pledge to my master the king of Assyria, and I will give you two thousand horses, if you are able on your part to set riders on them. ^8

How then can you turn away the face of one captain of the least of my master's servants, and put your trust on Egypt for chariots and for horsemen? ^9

Have I come up now without Yahweh against this land to destroy it? Yahweh said to me, "Go up against this land, and destroy it."'" ^10

Then [[people/Eliakim|Eliakim]], [[people/Shebnah|Shebna]] and [[people/Joah|Joah]] said to [[people/Rabshakeh|Rabshakeh]], "Please speak to your servants in Aramaic, for we understand it; and don't speak to us in the Jews' language in the hearing of the people who are on the wall." ^11

But [[people/Rabshakeh|Rabshakeh]] said, "Has my master sent me only to your master and to you, to speak these words, and not to the men who sit on the wall, who will eat their own dung and drink their own urine with you?" ^12

Then [[people/Rabshakeh|Rabshakeh]] stood, and called out with a loud voice in the Jews' language, and said, "Hear the words of the great king, the king of Assyria! ^13

Thus says the king, 'Don't let [[people/Hezekiah|Hezekiah]] deceive you; for he will not be able to deliver you. ^14

Don't let [[people/Hezekiah|Hezekiah]] make you trust in Yahweh, saying, "Yahweh will surely deliver us.  This city won't be given into the hand of the king of Assyria."' ^15

Don't listen to [[people/Hezekiah|Hezekiah]], for thus says the king of Assyria, 'Make your peace with me, and come out to me; and each of you eat from his vine, and each one from his fig tree, and each one of you drink the waters of his own cistern; ^16

until I come and take you away to a land like your own land, a land of grain and new wine, a land of bread and vineyards. ^17

Beware lest [[people/Hezekiah|Hezekiah]] persuade you, saying, "Yahweh will deliver us." Have any of the gods of the nations delivered their lands from the hand of the king of Assyria? ^18

Where are the gods of Hamath and Arpad?  Where are the gods of Sepharvaim?  Have they delivered Samaria from my hand? ^19

Who are they among all the gods of these countries that have delivered their country out of my hand, that Yahweh should deliver Jerusalem out of my hand?'" ^20

But they remained silent, and said nothing in reply, for the king's commandment was, "Don't answer him." ^21

Then [[people/Eliakim|Eliakim]] the son of [[people/Hilkiah|Hilkiah]], who was over the household, and [[people/Shebnah|Shebna]] the scribe, and [[people/Joah|Joah]], the son of [[people/Asaph|Asaph]], the recorder, came to [[people/Hezekiah|Hezekiah]] with their clothes torn, and told him the words of [[people/Rabshakeh|Rabshakeh]]. ^22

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