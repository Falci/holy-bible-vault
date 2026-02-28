---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 27
verses: 13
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
## Chapter 27
In that day, Yahweh with his hard and great and strong sword will punish leviathan, the fleeing serpent, and leviathan the twisted serpent; and he will kill the dragon that is in the sea. ^1

In that day, sing to her, "A pleasant vineyard! ^2

I, Yahweh, am its keeper.  I will water it every moment. Lest anyone damage it, I will keep it night and day. ^3

Wrath is not in me, but if I should find briers and thorns, I would do battle!  I would march on them and I would burn them together. ^4

Or else let him take hold of my strength, that he may make peace with me.  Let him make peace with me." ^5

In days to come, Jacob will take root.  Israel will blossom and bud. They will fill the surface of the world with fruit. ^6

Has he struck them as he struck those who struck them? Or are they killed like those who killed them were killed? ^7

In measure, when you send them away, you contend with them. He has removed them with his rough blast in the day of the east wind. ^8

Therefore, by this the iniquity of Jacob will be forgiven, and this is all the fruit of taking away his sin: that he makes all the stones of the altar as chalk stones that are beaten in pieces, so that the Asherim and the incense altars shall rise no more. ^9

For the fortified city is solitary, a habitation deserted and forsaken, like the wilderness.  The calf will feed there, and there he will lie down, and consume its branches. ^10

When its boughs are withered, they will be broken off. The women will come and set them on fire, for they are a people of no understanding.  Therefore he who made them will not have compassion on them, and he who formed them will show them no favor. ^11

It will happen in that day, that Yahweh will thresh from the flowing stream of the Euphrates to the brook of Egypt; and you will be gathered one by one, children of [[people/Jacob|Israel]]. ^12

It will happen in that day that a great trumpet will be blown; and those who were ready to perish in the land of Assyria, and those who were outcasts in the land of Egypt, shall come; and they will worship Yahweh in the holy mountain at Jerusalem. ^13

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