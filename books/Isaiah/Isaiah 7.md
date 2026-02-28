---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 7
verses: 25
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
## Chapter 7
It happened in the days of [[people/Ahaz|Ahaz]] the son of [[people/Jotham_2|Jotham]], the son of [[people/Azariah_3|Uzziah]], king of Judah, that [[people/Rezin|Rezin]] the king of Syria, and [[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]], king of Israel, went up to Jerusalem to war against it, but could not prevail against it. ^1

It was told the house of [[people/David|David]], saying, "Syria is allied with Ephraim."  His heart trembled, and the heart of his people, as the trees of the forest tremble with the wind. ^2

Then Yahweh said to [[people/Isaiah|Isaiah]], "Go out now to meet [[people/Ahaz|Ahaz]], you, and Shearjashub your son, at the end of the conduit of the upper pool, on the highway of the fuller's field. ^3

Tell him, 'Be careful, and keep calm.  Don't be afraid, neither let your heart be faint because of these two tails of smoking firebrands, for the fierce anger of [[people/Rezin|Rezin]] and Syria, and of the [[people/Pekah|son of Remaliah]]. ^4

Because Syria, Ephraim, and the [[people/Pekah|son of Remaliah]], have plotted evil against you, saying, ^5

"Let's go up against Judah, and tear it apart, and let's divide it among ourselves, and set up a king in the midst of it, even the son of [[people/Tabeel_2|Tabeel]]." ^6

This is what the Lord Yahweh says:  "It shall not stand, neither shall it happen." ^7

For the head of Syria is Damascus, and the head of Damascus is [[people/Rezin|Rezin]]; and within sixty-five years Ephraim shall be broken in pieces, so that it shall not be a people; ^8

and the head of Ephraim is Samaria, and the head of Samaria is Remaliah's son.  If you will not believe, surely you shall not be established.'" ^9

Yahweh spoke again to [[people/Ahaz|Ahaz]], saying, ^10

"Ask a sign of Yahweh your God; ask it either in the depth, or in the height above." ^11

But [[people/Ahaz|Ahaz]] said, "I will not ask, neither will I tempt Yahweh." ^12

He said, "Listen now, house of [[people/David|David]]:  Is it not enough for you to try the patience of men, that you will try the patience of my [[people/YHVH|God]] also? ^13

Therefore the [[people/YHVH|Lord]] himself will give you a sign. Behold, the virgin will conceive, and bear a son, and shall call his name [[people/Immanuel|Immanuel]].{"Immanuel" means "God with us."} ^14

He shall eat butter and honey when he knows to refuse the evil, and choose the good. ^15

For before the child knows to refuse the evil, and choose the good, the land whose two kings you abhor shall be forsaken. ^16

Yahweh will bring on you, on your people, and on your father's house, days that have not come, from the day that Ephraim departed from Judah; even the king of Assyria. ^17

It will happen in that day that Yahweh will whistle for the fly that is in the uttermost part of the rivers of Egypt, and for the bee that is in the land of Assyria. ^18

They shall come, and shall all rest in the desolate valleys, in the clefts of the rocks, on all thorn hedges, and on all pastures. ^19

In that day the [[people/YHVH|Lord]] will shave with a razor that is hired in the parts beyond the River, even with the king of Assyria, the head and the hair of the feet; and it shall also consume the beard. ^20

It shall happen in that day that a man shall keep alive a young cow, and two sheep; ^21

and it shall happen, that because of the abundance of milk which they shall give he shall eat butter:  for everyone will eat butter and honey that is left in the midst of the land. ^22

It will happen in that day that every place where there were a thousand vines at a thousand silver shekels, shall be for briers and thorns. ^23

People will go there with arrows and with bow, because all the land will be briers and thorns. ^24

All the hills that were cultivated with the hoe, you shall not come there for fear of briers and thorns; but it shall be for the sending forth of oxen, and for the treading of sheep." ^25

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