---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 47
verses: 23
---
# Ezekiel 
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
## Chapter 47
He brought me back to the door of the house; and behold, waters issued out from under the threshold of the house eastward; (for the forefront of the house was toward the east;) and the waters came down from under, from the right side of the house, on the south of the altar. ^1

Then he brought me out by the way of the gate northward, and led me round by the way outside to the outer gate, by the way of [the gate] that looks toward the east; and behold, there ran out waters on the right side. ^2

When the man went forth eastward with the line in his hand, he measured one thousand cubits, and he caused me to pass through the waters, waters that were to the ankles. ^3

Again he measured one thousand, and caused me to pass through the waters, waters that were to the knees.  Again he measured one thousand, and caused me to pass through [the waters], waters that were to the waist. ^4

Afterward he measured one thousand; [and it was] a river that I could not pass through; for the waters were risen, waters to swim in, a river that could not be passed through. ^5

He said to me, [[people/Ezekiel|Son of man]], have you seen [this]? Then he brought me, and caused me to return to the bank of the river. ^6

Now when I had returned, behold, on the bank of the river were very many trees on the one side and on the other. ^7

Then said he to me, These waters issue forth toward the eastern region, and shall go down into the Arabah; and they shall go toward the sea; into the sea [shall the waters go] which were made to issue forth; and the waters shall be healed. ^8

It shall happen, that every living creature which swarms, in every place where the rivers come, shall live; and there shall be a very great multitude of fish; for these waters are come there, and [the waters of the sea] shall be healed, and everything shall live wherever the river comes. ^9

It shall happen, that fishermen shall stand by it: from En Gedi even to En Eglaim shall be a place for the spreading of nets; their fish shall be after their kinds, as the fish of the great sea, exceeding many. ^10

But the miry places of it, and the marshes of it, shall not be healed; they shall be given up to salt. ^11

By the river on the bank of it, on this side and on that side, shall grow every tree for food, whose leaf shall not wither, neither shall the fruit of it fail:  it shall bring forth new fruit every month, because the waters of it issue out of the sanctuary; and the fruit of it shall be for food, and the leaf of it for healing. ^12

Thus says the Lord Yahweh:  This shall be the border, by which you shall divide the land for inheritance according to the twelve tribes of [[people/Jacob|Israel]]:  [[people/Joseph|Joseph]] [shall have two] portions. ^13

You shall inherit it, one as well as another; for I swore to give it to your fathers:  and this land shall fall to you for inheritance. ^14

This shall be the border of the land:  On the north side, from the great sea, by the way of Hethlon, to the entrance of Zedad; ^15

Hamath, Berothah, Sibraim, which is between the border of Damascus and the border of Hamath; Hazer Hatticon, which is by the border of Hauran. ^16

The border from the sea, shall be Hazar Enon at the border of Damascus; and on the north northward is the border of Hamath. This is the north side. ^17

The east side, between Hauran and Damascus and Gilead, and the land of Israel, shall be the Jordan; from the [north] border to the east sea shall you measure. This is the east side. ^18

The south side southward shall be from Tamar as far as the waters of Meriboth Kadesh, to the brook [of Egypt], to the great sea. This is the south side southward. ^19

The west side shall be the great sea, from the [south] border as far as over against the entrance of Hamath. This is the west side. ^20

So shall you divide this land to you according to the tribes of [[people/Jacob|Israel]]. ^21

It shall happen, that you shall divide it by lot for an inheritance to you and to the strangers who sojourn among you, who shall father children among you; and they shall be to you as the native-born among the children of [[people/Jacob|Israel]]; they shall have inheritance with you among the tribes of Israel. ^22

It shall happen, that in what tribe the stranger sojourns, there shall you give him his inheritance, says the Lord Yahweh. ^23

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