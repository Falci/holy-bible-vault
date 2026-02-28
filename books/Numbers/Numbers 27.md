---
type: chapter
book: Numbers 
book_id: 4 
chapter: 27
verses: 23
---
# Numbers 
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
Then drew near the daughters of [[people/Zelophehad|Zelophehad]], the son of [[people/Hepher|Hepher]], the son of [[people/Gilead|Gilead]], the son of [[people/Machir|Machir]], the son of [[people/Manasseh|Manasseh]], of the families of Manasseh the son of [[people/Joseph|Joseph]]; and these are the names of his daughters:  [[people/Mahlah|Mahlah]], [[people/Noah_2|Noah]], and [[people/Hoglah|Hoglah]], and [[people/Milcah_2|Milcah]], and [[people/Tirzah|Tirzah]]. ^1

They stood before [[people/Moses|Moses]], and before [[people/Eleazar|Eleazar]] the priest, and before the princes and all the congregation, at the door of the tent of meeting, saying, ^2

Our father died in the wilderness, and he was not among the company of those who gathered themselves together against Yahweh in the company of [[people/Korah_3|Korah]]:  but he died in his own sin; and he had no sons. ^3

Why should the name of our father be taken away from among his family, because he had no son?  Give to us a possession among the brothers of our father. ^4

[[people/Moses|Moses]] brought their cause before Yahweh. ^5

Yahweh spoke to [[people/Moses|Moses]], saying, ^6

The daughters of [[people/Zelophehad|Zelophehad]] speak right:  you shall surely give them a possession of an inheritance among their father's brothers; and you shall cause the inheritance of their father to pass to them. ^7

You shall speak to the children of [[people/Jacob|Israel]], saying, If a man die, and have no son, then you shall cause his inheritance to pass to his daughter. ^8

If he have no daughter, then you shall give his inheritance to his brothers. ^9

If he have no brothers, then you shall give his inheritance to his father's brothers. ^10

If his father have no brothers, then you shall give his inheritance to his kinsman who is next to him of his family, and he shall possess it:  and it shall be to the children of [[people/Jacob|Israel]] a statute [and] ordinance, as Yahweh commanded [[people/Moses|Moses]]. ^11

Yahweh said to [[people/Moses|Moses]], Go up into this mountain of Abarim, and see the land which I have given to the children of [[people/Jacob|Israel]]. ^12

When you have seen it, you also shall be gathered to your people, as [[people/Aaron|Aaron]] your brother was gathered; ^13

because you rebelled against my word in the wilderness of Zin, in the strife of the congregation, to sanctify me at the waters before their eyes.  (These are the waters of Meribah of Kadesh in the wilderness of Zin.) ^14

[[people/Moses|Moses]] spoke to Yahweh, saying, ^15

Let Yahweh, the [[people/YHVH|God]] of the spirits of all flesh, appoint a man over the congregation, ^16

who may go out before them, and who may come in before them, and who may lead them out, and who may bring them in; that the congregation of Yahweh not be as sheep which have no shepherd. ^17

Yahweh said to [[people/Moses|Moses]], Take [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], a man in whom is the Spirit, and lay your hand on him; ^18

and set him before [[people/Eleazar|Eleazar]] the priest, and before all the congregation; and give him a charge in their sight. ^19

You shall put of your honor on him, that all the congregation of the children of [[people/Jacob|Israel]] may obey. ^20

He shall stand before [[people/Eleazar|Eleazar]] the priest, who shall inquire for him by the judgment of the Urim before Yahweh: at his word shall they go out, and at his word they shall come in, both he, and all the children of [[people/Jacob|Israel]] with him, even all the congregation. ^21

[[people/Moses|Moses]] did as Yahweh commanded him; and he took [[people/Joshua|Joshua]], and set him before [[people/Eleazar|Eleazar]] the priest, and before all the congregation: ^22

and he laid his hands on him, and gave him a charge, as Yahweh spoke by [[people/Moses|Moses]]. ^23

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