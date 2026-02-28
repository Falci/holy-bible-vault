---
type: chapter
book: Micah 
book_id: 33 
chapter: 5
verses: 15
---
# Micah 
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
## Chapter 5
Now you shall gather yourself in troops, daughter of troops. He has laid siege against us.  They will strike the judge of Israel with a rod on the cheek. ^1

But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come forth to me that is to be ruler in Israel; whose goings forth are from of old, from everlasting. ^2

Therefore he will abandon them until the time that she who is in labor gives birth.  Then the rest of his brothers will return to the children of [[people/Jacob|Israel]]. ^3

He shall stand, and shall shepherd in the strength of Yahweh, in the majesty of the name of Yahweh his God: and they will live, for then he will be great to the ends of the earth. ^4

He will be our peace when Assyria invades our land, and when he marches through our fortresses, then we will raise against him seven shepherds, and eight leaders of men. ^5

They will rule the land of Assyria with the sword, and the land of Nimrod in its gates.  He will deliver us from the Assyrian, when he invades our land, and when he marches within our border. ^6

The remnant of Jacob will be in the midst of many peoples, like dew from Yahweh, like showers on the grass, that don't wait for man, nor wait for the sons of men. ^7

The remnant of Jacob will be among the nations, in the midst of many peoples, like a lion among the animals of the forest, like a young lion among the flocks of sheep; who, if he goes through, treads down and tears in pieces, and there is no one to deliver. ^8

Let your hand be lifted up above your adversaries, and let all of your enemies be cut off. ^9

"It will happen in that day," says Yahweh, "That I will cut off your horses out of the midst of you, and will destroy your chariots. ^10

I will cut off the cities of your land, and will tear down all your strongholds. ^11

I will destroy witchcraft from your hand; and you shall have no soothsayers. ^12

I will cut off your engraved images and your pillars out of your midst; and you shall no more worship the work of your hands. ^13

I will uproot your Asherim out of your midst; and I will destroy your cities. ^14

I will execute vengeance in anger, and wrath on the nations that didn't listen." ^15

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