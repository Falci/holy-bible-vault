---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 5
verses: 14
---
# 2 Chronicles 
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
Thus all the work that [[people/Solomon|Solomon]] did for the house of Yahweh was finished.  Solomon brought in the things that [[people/David|David]] his father had dedicated, even the silver, and the gold, and all the vessels, and put them in the treasuries of the house of [[people/YHVH|God]]. ^1

Then [[people/Solomon|Solomon]] assembled the elders of Israel, and all the heads of the tribes, the princes of the fathers' [houses] of the children of Israel, to Jerusalem, to bring up the ark of the covenant of Yahweh out of the city of [[people/David|David]], which is Zion. ^2

And all the men of Israel assembled themselves to the king at the feast, which was [in] the seventh month. ^3

All the elders of Israel came:  and the Levites took up the ark; ^4

and they brought up the ark, and the tent of meeting, and all the holy vessels that were in the Tent; these did the priests the Levites bring up. ^5

[[people/Solomon|King Solomon]] and all the congregation of Israel, that were assembled to him, were before the ark, sacrificing sheep and oxen, that could not be counted nor numbered for multitude. ^6

The priests brought in the ark of the covenant of Yahweh to its place, into the oracle of the house, to the most holy place, even under the wings of the cherubim. ^7

For the cherubim spread forth their wings over the place of the ark, and the cherubim covered the ark and the poles of it above. ^8

The poles were so long that the ends of the poles were seen from the ark before the oracle; but they were not seen outside: and there it is to this day. ^9

There was nothing in the ark save the two tables which [[people/Moses|Moses]] put [there] at Horeb, when Yahweh made a covenant with the children of [[people/Jacob|Israel]], when they came out of Egypt. ^10

It happened, when the priests were come out of the holy place, (for all the priests who were present had sanctified themselves, and did not keep their divisions; ^11

also the Levites who were the singers, all of them, even [[people/Asaph_2|Asaph]], [[people/Heman_2|Heman]], [[people/Jeduthun|Jeduthun]], and their sons and their brothers, arrayed in fine linen, with cymbals and stringed instruments and harps, stood at the east end of the altar, and with them one hundred twenty priests sounding with trumpets;) ^12

it happened, when the trumpeters and singers were as one, to make one sound to be heard in praising and thanking Yahweh; and when they lifted up their voice with the trumpets and cymbals and instruments of music, and praised Yahweh, [saying], For he is good; for his loving kindness endures forever; that then the house was filled with a cloud, even the house of Yahweh, ^13

so that the priests could not stand to minister by reason of the cloud:  for the glory of Yahweh filled the house of [[people/YHVH|God]]. ^14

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