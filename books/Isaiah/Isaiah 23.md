---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 23
verses: 18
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
## Chapter 23
The burden of Tyre.  Howl, you ships of Tarshish!  For it is laid waste, so that there is no house, no entering in. From the land of Kittim it is revealed to them. ^1

Be still, you inhabitants of the coast, you whom the merchants of Sidon, that pass over the sea, have replenished. ^2

On great waters, the seed of the Shihor, the harvest of the Nile, was her revenue.  She was the market of nations. ^3

Be ashamed, Sidon; for the sea has spoken, the stronghold of the sea, saying, "I have not travailed, nor brought forth, neither have I nourished young men, nor brought up virgins." ^4

When the report comes to Egypt, they will be in anguish at the report of Tyre. ^5

Pass over to Tarshish!  Wail, you inhabitants of the coast! ^6

Is this your joyous city, whose antiquity is of ancient days, whose feet carried her far away to travel? ^7

Who has planned this against Tyre, the giver of crowns, whose merchants are princes, whose traffickers are the honorable of the earth? ^8

Yahweh of Armies has planned it, to stain the pride of all glory, to bring into contempt all the honorable of the earth. ^9

Pass through your land like the Nile, daughter of Tarshish. There is no restraint any more. ^10

He has stretched out his hand over the sea.  He has shaken the kingdoms.  Yahweh has ordered the destruction of Canaan's strongholds. ^11

He said, "You shall rejoice no more, you oppressed virgin daughter of Sidon.  Arise, pass over to Kittim. Even there you will have no rest." ^12

Behold, the land of the Chaldeans.  This people was not. The Assyrians founded it for those who dwell in the wilderness. They set up their towers.  They overthrew its palaces. They made it a ruin. ^13

Howl, you ships of Tarshish, for your stronghold is laid waste! ^14

It will come to pass in that day that Tyre will be forgotten seventy years, according to the days of one king. After the end of seventy years it will be to Tyre like in the song of the prostitute. ^15

Take a harp; go about the city, you prostitute that has been forgotten.  Make sweet melody.  Sing many songs, that you may be remembered. ^16

It will happen after the end of seventy years that Yahweh will visit Tyre, and she shall return to her wages, and will play the prostitute with all the kingdoms of the world on the surface of the earth. ^17

Her merchandise and her wages will be holiness to Yahweh. It will not be treasured nor laid up; for her merchandise will be for those who dwell before Yahweh, to eat sufficiently, and for durable clothing. ^18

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