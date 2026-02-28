---
type: chapter
book: Micah 
book_id: 33 
chapter: 1
verses: 16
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
## Chapter 1
The word of Yahweh that came to [[people/Micah_4|Micah]] the Morashtite in the days of [[people/Jotham_2|Jotham]], [[people/Ahaz|Ahaz]], and [[people/Hezekiah|Hezekiah]], kings of Judah, which he saw concerning Samaria and Jerusalem. ^1

Hear, you peoples, all of you.  Listen, O earth, and all that is therein:  and let the [[people/YHVH|Lord]] Yahweh be witness against you, the Lord from his holy temple. ^2

For, behold, Yahweh comes forth out of his place, and will come down and tread on the high places of the earth. ^3

The mountains melt under him, and the valleys split apart, like wax before the fire, like waters that are poured down a steep place. ^4

"All this is for the disobedience of Jacob, and for the sins of the house of [[people/Jacob|Israel]].  What is the disobedience of Jacob?  Isn't it Samaria?  And what are the high places of Judah?  Aren't they Jerusalem? ^5

Therefore I will make Samaria like a rubble heap of the field, like places for planting vineyards; and I will pour down its stones into the valley, and I will uncover its foundations. ^6

All her idols will be beaten to pieces, and all her temple gifts will be burned with fire, and all her images I will destroy; for of the hire of a prostitute has she gathered them, and to the hire of a prostitute shall they return." ^7

For this I will lament and wail; I will go stripped and naked; I will howl like the jackals, and moan like the daughters of owls. ^8

For her wounds are incurable; for it has come even to Judah. It reaches to the gate of my people, even to Jerusalem. ^9

Don't tell it in Gath.  Don't weep at all.  At Beth Ophrah{Beth Ophrah means literally "House of Dust."} I have rolled myself in the dust. ^10

Pass on, inhabitant of Shaphir, in nakedness and shame. The inhabitant of Zaanan won't come out.  The wailing of Beth Ezel will take from you his protection. ^11

For the inhabitant of Maroth waits anxiously for good, because evil has come down from Yahweh to the gate of Jerusalem. ^12

Harness the chariot to the swift steed, inhabitant of Lachish. She was the beginning of sin to the daughter of Zion; For the transgressions of Israel were found in you. ^13

Therefore you will give a parting gift to Moresheth Gath. The houses of Achzib will be a deceitful thing to the kings of Israel. ^14

I will yet bring to you, inhabitant of Mareshah. He who is the glory of Israel will come to Adullam. ^15

Shave your heads, and cut off your hair for the children of your delight.  Enlarge your baldness like the vulture; for they have gone into captivity from you! ^16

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