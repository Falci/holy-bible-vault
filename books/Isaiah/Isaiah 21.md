---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 21
verses: 17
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
## Chapter 21
The burden of the wilderness of the sea.  As whirlwinds in the South sweep through, it comes from the wilderness, from an awesome land. ^1

A grievous vision is declared to me.  The treacherous man deals treacherously, and the destroyer destroys. Go up, Elam; attack!  I have stopped all of Media's sighing. ^2

Therefore my thighs are filled with anguish.  Pains have taken hold on me, like the pains of a woman in labor. I am in so much pain that I can't hear.  I so am dismayed that I can't see. ^3

My heart flutters.  Horror has frightened me.  The twilight that I desired has been turned into trembling for me. ^4

They prepare the table.  They set the watch.  They eat. They drink.  Rise up, you princes, oil the shield! ^5

For the [[people/YHVH|Lord]] said to me, "Go, set a watchman.  Let him declare what he sees. ^6

When he sees a troop, horsemen in pairs, a troop of donkeys, a troop of camels, he shall listen diligently with great attentiveness." ^7

He cried like a lion:  "[[people/YHVH|Lord]], I stand continually on the watchtower in the daytime, and every night I stay at my post. ^8

Behold, here comes a troop of men, horsemen in pairs." He answered, "Fallen, fallen is Babylon; and all the engraved images of her gods are broken to the ground. ^9

You are my threshing, and the grain of my floor!" That which I have heard from Yahweh of Armies, the [[people/YHVH|God of Israel]], I have declared to you. ^10

The burden of Dumah.  One calls to me out of Seir, "Watchman, what of the night?  Watchman, what of the night?" ^11

The watchman said, "The morning comes, and also the night. If you will inquire, inquire.  Come back again." ^12

The burden on Arabia.  In the forest in Arabia you will lodge, you caravans of Dedanites. ^13

They brought water to him who was thirsty.  The inhabitants of the land of Tema met the fugitives with their bread. ^14

For they fled away from the swords, from the drawn sword, from the bent bow, and from the heat of battle. ^15

For the [[people/YHVH|Lord]] said to me, "Within a year, as a worker bound by contract would count it, all the glory of Kedar will fail, ^16

and the residue of the number of the archers, the mighty men of the children of Kedar, will be few; for Yahweh, the God of Israel, has spoken it." ^17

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