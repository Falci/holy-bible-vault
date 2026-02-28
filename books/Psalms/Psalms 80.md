---
type: chapter
book: Psalms 
book_id: 19 
chapter: 80
verses: 19
---
# Psalms 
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
## Chapter 80
<<For the Chief Musician.  To the tune of "The Lilies of the Covenant."  A Psalm by Asaph.>> Hear us, [[people/YHVH|Shepherd of Israel]], you who lead Joseph like a flock, you who sit above the cherubim, shine forth. ^1

Before Ephraim and Benjamin and Manasseh, stir up your might! Come to save us! ^2

Turn us again, [[people/YHVH|God]].  Cause your face to shine, and we will be saved. ^3

Yahweh God of Armies, How long will you be angry against the prayer of your people? ^4

You have fed them with the bread of tears, and given them tears to drink in large measure. ^5

You make us a source of contention to our neighbors. Our enemies laugh among themselves. ^6

Turn us again, God of Armies.  Cause your face to shine, and we will be saved. ^7

You brought a vine out of Egypt.  You drove out the nations, and planted it. ^8

You cleared the ground for it.  It took deep root, and filled the land. ^9

The mountains were covered with its shadow.  Its boughs were like [[people/YHVH|God]]'s cedars. ^10

It sent out its branches to the sea, Its shoots to the River. ^11

Why have you broken down its walls, so that all those who pass by the way pluck it? ^12

The boar out of the wood ravages it.  The wild animals of the field feed on it. ^13

Turn again, we beg you, God of Armies.  Look down from heaven, and see, and visit this vine, ^14

the stock which your right hand planted, the branch that you made strong for yourself. ^15

It's burned with fire.  It's cut down.  They perish at your rebuke. ^16

Let your hand be on the man of your right hand, on the son of man whom you made strong for yourself. ^17

So we will not turn away from you.  Revive us, and we will call on your name. ^18

Turn us again, Yahweh God of Armies.  Cause your face to shine, and we will be saved. ^19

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