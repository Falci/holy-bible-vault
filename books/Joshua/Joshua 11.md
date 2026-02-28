---
type: chapter
book: Joshua 
book_id: 6 
chapter: 11
verses: 23
---
# Joshua 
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
## Chapter 11
It happened, when Jabin king of Hazor heard of it, that he sent to [[people/Jobab_3|Jobab]] king of Madon, and to the king of Shimron, and to the king of Achshaph, ^1

and to the kings who were on the north, in the hill country, and in the Arabah south of Chinneroth, and in the lowland, and in the heights of Dor on the west, ^2

to the Canaanite on the east and on the west, and the Amorite, and the Hittite, and the Perizzite, and the Jebusite in the hill country, and the Hivite under Hermon in the land of Mizpah. ^3

They went out, they and all their armies with them, much people, even as the sand that is on the seashore in multitude, with horses and chariots very many. ^4

All these kings met together; and they came and encamped together at the waters of Merom, to fight with Israel. ^5

Yahweh said to [[people/Joshua|Joshua]], Don't be afraid because of them; for tomorrow at this time will I deliver them up all slain before Israel:  you shall hamstring their horses, and burn their chariots with fire. ^6

So [[people/Joshua|Joshua]] came, and all the people of war with him, against them by the waters of Merom suddenly, and fell on them. ^7

Yahweh delivered them into the hand of Israel, and they struck them, and chased them to great Sidon, and to Misrephoth Maim, and to the valley of Mizpeh eastward; and they struck them, until they left them none remaining. ^8

[[people/Joshua|Joshua]] did to them as Yahweh bade him:  he hamstrung their horses, and burnt their chariots with fire. ^9

[[people/Joshua|Joshua]] turned back at that time, and took Hazor, and struck the king of it with the sword:  for Hazor before was the head of all those kingdoms. ^10

They struck all the souls who were therein with the edge of the sword, utterly destroying them; there was none left who breathed: and he burnt Hazor with fire. ^11

All the cities of those kings, and all the kings of them, did [[people/Joshua|Joshua]] take, and he struck them with the edge of the sword, and utterly destroyed them; as [[people/Moses|Moses]] the servant of Yahweh commanded. ^12

But as for the cities that stood on their mounds, Israel burned none of them, save Hazor only; that did [[people/Joshua|Joshua]] burn. ^13

All the spoil of these cities, and the livestock, the children of Israel took for a prey to themselves; but every man they struck with the edge of the sword, until they had destroyed them, neither left they any who breathed. ^14

As Yahweh commanded [[people/Moses|Moses]] his servant, so did Moses command [[people/Joshua|Joshua]]: and so did Joshua; he left nothing undone of all that Yahweh commanded Moses. ^15

So [[people/Joshua|Joshua]] took all that land, the hill country, and all the South, and all the land of Goshen, and the lowland, and the Arabah, and the hill country of Israel, and the lowland of the same; ^16

from Mount Halak, that goes up to Seir, even to Baal Gad in the valley of Lebanon under Mount Hermon:  and all their kings he took, and struck them, and put them to death. ^17

[[people/Joshua|Joshua]] made war a long time with all those kings. ^18

There was not a city that made peace with the children of [[people/Jacob|Israel]], save the Hivites the inhabitants of Gibeon: they took all in battle. ^19

For it was of Yahweh to harden their hearts, to come against Israel in battle, that he might utterly destroy them, that they might have no favor, but that he might destroy them, as Yahweh commanded [[people/Moses|Moses]]. ^20

[[people/Joshua|Joshua]] came at that time, and cut off the Anakim from the hill country, from Hebron, from Debir, from Anab, and from all the hill country of Judah, and from all the hill country of Israel:  Joshua utterly destroyed them with their cities. ^21

There was none of the Anakim left in the land of the children of [[people/Jacob|Israel]]:  only in Gaza, in Gath, and in Ashdod, did some remain. ^22

So [[people/Joshua|Joshua]] took the whole land, according to all that Yahweh spoke to [[people/Moses|Moses]]; and Joshua gave it for an inheritance to Israel according to their divisions by their tribes. The land had rest from war. ^23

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