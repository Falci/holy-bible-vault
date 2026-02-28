---
type: chapter
book: Nahum 
book_id: 34 
chapter: 1
verses: 15
---
# Nahum 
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
An oracle about Nineveh.  The book of the vision of [[people/Nahum|Nahum]] the Elkoshite. ^1

Yahweh is a jealous [[people/YHVH|God]] and avenges.  Yahweh avenges and is full of wrath.  Yahweh takes vengeance on his adversaries, and he maintains wrath against his enemies. ^2

Yahweh is slow to anger, and great in power, and will by no means leave the guilty unpunished.  Yahweh has his way in the whirlwind and in the storm, and the clouds are the dust of his feet. ^3

He rebukes the sea, and makes it dry, and dries up all the rivers. Bashan languishes, and Carmel; and the flower of Lebanon languishes. ^4

The mountains quake before him, and the hills melt away. The earth trembles at his presence, yes, the world, and all who dwell in it. ^5

Who can stand before his indignation?  Who can endure the fierceness of his anger?  His wrath is poured out like fire, and the rocks are broken apart by him. ^6

Yahweh is good, a stronghold in the day of trouble; and he knows those who take refuge in him. ^7

But with an overflowing flood, he will make a full end of her place, and will pursue his enemies into darkness. ^8

What do you plot against Yahweh?  He will make a full end. Affliction won't rise up the second time. ^9

For entangled like thorns, and drunken as with their drink, they are consumed utterly like dry stubble. ^10

There is one gone forth out of you, who devises evil against Yahweh, who counsels wickedness. ^11

Thus says Yahweh:  "Though they be in full strength, and likewise many, even so they will be cut down, and he shall pass away. Though I have afflicted you, I will afflict you no more. ^12

Now will I break his yoke from off you, and will burst your bonds apart." ^13

Yahweh has commanded concerning you:  "No more descendants will bear your name.  Out of the house of your gods, will I cut off the engraved image and the molten image. I will make your grave, for you are vile." ^14

Behold, on the mountains the feet of him who brings good news, who publishes peace!  Keep your feasts, Judah!  Perform your vows, for the wicked one will no more pass through you. He is utterly cut off. ^15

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