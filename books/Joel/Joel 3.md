---
type: chapter
book: Joel 
book_id: 29 
chapter: 3
verses: 21
---
# Joel 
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
## Chapter 3
"For, behold, in those days, and in that time, when I restore the fortunes of Judah and Jerusalem, ^1

I will gather all nations, and will bring them down into the valley of Jehoshaphat; and I will execute judgment on them there for my people, and for my heritage, Israel, whom they have scattered among the nations.  They have divided my land, ^2

and have cast lots for my people, and have given a boy for a prostitute, and sold a girl for wine, that they may drink. ^3

"Yes, and what are you to me, Tyre, and Sidon, and all the regions of Philistia?  Will you repay me? And if you repay me, I will swiftly and speedily return your repayment on your own head. ^4

Because you have taken my silver and my gold, and have carried my finest treasures into your temples, ^5

and have sold the children of [[people/Judah|Judah]] and the children of Jerusalem to the sons of the Greeks, that you may remove them far from their border. ^6

Behold, I will stir them up out of the place where you have sold them, and will return your repayment on your own head; ^7

and I will sell your sons and your daughters into the hands of the children of [[people/Judah|Judah]], and they will sell them to the men of Sheba, to a faraway nation, for Yahweh has spoken it." ^8

Proclaim this among the nations:  "Prepare for war! Stir up the mighty men.  Let all the warriors draw near. Let them come up. ^9

Beat your plowshares into swords, and your pruning hooks into spears. Let the weak say, 'I am strong.' ^10

Hurry and come, all you surrounding nations, and gather yourselves together."  Cause your mighty ones to come down there, Yahweh. ^11

"Let the nations arouse themselves, and come up to the valley of Jehoshaphat; for there will I sit to judge all the surrounding nations. ^12

Put in the sickle; for the harvest is ripe.  Come, tread, for the winepress is full, the vats overflow, for their wickedness is great." ^13

Multitudes, multitudes in the valley of decision! For the day of Yahweh is near, in the valley of decision. ^14

The sun and the moon are darkened, and the stars withdraw their shining. ^15

Yahweh will roar from Zion, and thunder from Jerusalem; and the heavens and the earth will shake; but Yahweh will be a refuge to his people, and a stronghold to the children of [[people/Jacob|Israel]]. ^16

"So you will know that I am Yahweh, your God, dwelling in Zion, my holy mountain.  Then Jerusalem will be holy, and no strangers will pass through her any more. ^17

It will happen in that day, that the mountains will drop down sweet wine, the hills will flow with milk, all the brooks of Judah will flow with waters, and a fountain will come forth from the house of Yahweh, and will water the valley of Shittim. ^18

Egypt will be a desolation, and Edom will be a desolate wilderness, for the violence done to the children of [[people/Judah|Judah]], because they have shed innocent blood in their land. ^19

But Judah will be inhabited forever, and Jerusalem from generation to generation. ^20

I will cleanse their blood, that I have not cleansed: for Yahweh dwells in Zion." ^21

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