---
type: chapter
book: Joshua 
book_id: 6 
chapter: 18
verses: 28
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
## Chapter 18
The whole congregation of the children of [[people/Jacob|Israel]] assembled themselves together at Shiloh, and set up the tent of meeting there: and the land was subdued before them. ^1

There remained among the children of [[people/Jacob|Israel]] seven tribes, which had not yet divided their inheritance. ^2

[[people/Joshua|Joshua]] said to the children of [[people/Jacob|Israel]], How long are you slack to go in to possess the land, which Yahweh, the God of your fathers, has given you? ^3

Appoint for you three men of each tribe:  and I will send them, and they shall arise, and walk through the land, and describe it according to their inheritance; and they shall come to me. ^4

They shall divide it into seven portions:  Judah shall abide in his border on the south, and the house of [[people/Joseph|Joseph]] shall abide in their border on the north. ^5

You shall describe the land into seven portions, and bring [the description] here to me; and I will cast lots for you here before Yahweh our God. ^6

For the Levites have no portion among you; for the priesthood of Yahweh is their inheritance:  and Gad and Reuben and the half-tribe of Manasseh have received their inheritance beyond the Jordan eastward, which [[people/Moses|Moses]] the servant of Yahweh gave them. ^7

The men arose, and went:  and [[people/Joshua|Joshua]] charged those who went to describe the land, saying, Go and walk through the land, and describe it, and come again to me; and I will cast lots for you here before Yahweh in Shiloh. ^8

The men went and passed through the land, and described it by cities into seven portions in a book; and they came to [[people/Joshua|Joshua]] to the camp at Shiloh. ^9

[[people/Joshua|Joshua]] cast lots for them in Shiloh before Yahweh: and there Joshua divided the land to the children of [[people/Jacob|Israel]] according to their divisions. ^10

The lot of the tribe of the children of [[people/Benjamin|Benjamin]] came up according to their families:  and the border of their lot went out between the children of [[people/Judah|Judah]] and the children of [[people/Joseph|Joseph]]. ^11

Their border on the north quarter was from the Jordan; and the border went up to the side of Jericho on the north, and went up through the hill country westward; and the goings out of it were at the wilderness of Beth Aven. ^12

The border passed along from there to Luz, to the side of Luz (the same is Bethel), southward; and the border went down to Ataroth Addar, by the mountain that lies on the south of Beth Horon the lower. ^13

The border extended [there], and turned about on the west quarter southward, from the mountain that lies before Beth Horon southward; and the goings out of it were at Kiriath Baal (the same is Kiriath Jearim), a city of the children of [[people/Judah|Judah]]: this was the west quarter. ^14

The south quarter was from the uttermost part of Kiriath Jearim; and the border went out westward, and went out to the spring of the waters of Nephtoah; ^15

and the border went down to the uttermost part of the mountain that lies before the valley of the son of Hinnom, which is in the valley of Rephaim northward; and it went down to the valley of Hinnom, to the side of the Jebusite southward, and went down to En Rogel; ^16

and it extended northward, and went out at En Shemesh, and went out to Geliloth, which is over against the ascent of Adummim; and it went down to the stone of [[people/Bohan|Bohan]] the son of [[people/Reuben|Reuben]]; ^17

and it passed along to the side over against the Arabah northward, and went down to the Arabah; ^18

and the border passed along to the side of Beth Hoglah northward; and the goings out of the border were at the north bay of the Salt Sea, at the south end of the Jordan: this was the south border. ^19

The Jordan was the border of it on the east quarter. This was the inheritance of the children of [[people/Benjamin|Benjamin]], by the borders of it round about, according to their families. ^20

Now the cities of the tribe of the children of [[people/Benjamin|Benjamin]] according to their families were Jericho, and Beth Hoglah, and Emek Keziz, ^21

and Beth Arabah, and Zemaraim, and Bethel, ^22

and Avvim, and Parah, and Ophrah, ^23

and Chephar Ammoni, and Ophni, and Geba; twelve cities with their villages: ^24

Gibeon, and Ramah, and Beeroth, ^25

and Mizpeh, and Chephirah, and Mozah, ^26

and Rekem, and Irpeel, and Taralah, ^27

and Zelah, Eleph, and the Jebusite (the same is Jerusalem), Gibeath, [and] Kiriath; fourteen cities with their villages. This is the inheritance of the children of [[people/Benjamin|Benjamin]] according to their families. ^28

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