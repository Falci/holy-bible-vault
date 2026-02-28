---
type: chapter
book: Jonah 
book_id: 32 
chapter: 1
verses: 17
---
# Jonah 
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
## Chapter 1
Now the word of Yahweh came to [[people/Jonah|Jonah]] the son of [[people/Amittai|Amittai]], saying, ^1

"Arise, go to Nineveh, that great city, and preach against it, for their wickedness has come up before me." ^2

But [[people/Jonah|Jonah]] rose up to flee to Tarshish from the presence of Yahweh. He went down to Joppa, and found a ship going to Tarshish; so he paid its fare, and went down into it, to go with them to Tarshish from the presence of Yahweh. ^3

But Yahweh sent out a great wind on the sea, and there was a mighty storm on the sea, so that the ship was likely to break up. ^4

Then the mariners were afraid, and cried every man to his god. They threw the cargo that was in the ship into the sea, to lighten it.  But [[people/Jonah|Jonah]] had gone down into the innermost parts of the ship, and he was laying down, and was fast asleep. ^5

So the shipmaster came to him, and said to him, "What do you mean, sleeper?  Arise, call on your God{or, gods}! Maybe your God{or, gods} will notice us, so that we won't perish." ^6

They all said to each other, "Come, let us cast lots, that we may know for whose cause this evil is on us." So they cast lots, and the lot fell on [[people/Jonah|Jonah]]. ^7

Then they asked him, "Tell us, please, for whose cause this evil is on us.  What is your occupation?  Where do you come from? What is your country?  Of what people are you?" ^8

He said to them, "I am a Hebrew, and I fear Yahweh, the [[people/YHVH|God of heaven]], who has made the sea and the dry land." ^9

Then were the men exceedingly afraid, and said to him, "What is this that you have done?"  For the men knew that he was fleeing from the presence of Yahweh, because he had told them. ^10

Then said they to him, "What shall we do to you, that the sea may be calm to us?"  For the sea grew more and more stormy. ^11

He said to them, "Take me up, and throw me into the sea. Then the sea will be calm for you; for I know that because of me this great storm is on you." ^12

Nevertheless the men rowed hard to get them back to the land; but they could not, for the sea grew more and more stormy against them. ^13

Therefore they cried to Yahweh, and said, "We beg you, Yahweh, we beg you, let us not perish for this man's life, and don't lay on us innocent blood; for you, Yahweh, have done as it pleased you." ^14

So they took up [[people/Jonah|Jonah]], and threw him into the sea; and the sea ceased its raging. ^15

Then the men feared Yahweh exceedingly; and they offered a sacrifice to Yahweh, and made vows. ^16

Yahweh prepared a great fish to swallow up [[people/Jonah|Jonah]], and Jonah was in the belly of the fish three days and three nights. ^17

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