---
type: chapter
book: Numbers 
book_id: 4 
chapter: 36
verses: 13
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
## Chapter 36
The heads of the fathers' [houses] of the family of the children of [[people/Gilead|Gilead]], the son of [[people/Machir|Machir]], the son of [[people/Manasseh|Manasseh]], of the families of the sons of [[people/Joseph|Joseph]], came near, and spoke before [[people/Moses|Moses]], and before the princes, the heads of the fathers' [houses] of the children of [[people/Jacob|Israel]]: ^1

and they said, Yahweh commanded my lord to give the land for inheritance by lot to the children of [[people/Jacob|Israel]]: and my lord was commanded by Yahweh to give the inheritance of [[people/Zelophehad|Zelophehad]] our brother to his daughters. ^2

If they be married to any of the sons of the [other] tribes of the children of [[people/Jacob|Israel]], then will their inheritance be taken away from the inheritance of our fathers, and will be added to the inheritance of the tribe whereunto they shall belong: so will it be taken away from the lot of our inheritance. ^3

When the jubilee of the children of [[people/Jacob|Israel]] shall be, then will their inheritance be added to the inheritance of the tribe whereunto they shall belong:  so will their inheritance be taken away from the inheritance of the tribe of our fathers. ^4

[[people/Moses|Moses]] commanded the children of [[people/Jacob|Israel]] according to the word of Yahweh, saying, The tribe of the sons of [[people/Joseph|Joseph]] speaks right. ^5

This is the thing which Yahweh does command concerning the daughters of [[people/Zelophehad|Zelophehad]], saying, Let them be married to whom they think best; only into the family of the tribe of their father shall they be married. ^6

So shall no inheritance of the children of [[people/Jacob|Israel]] remove from tribe to tribe; for the children of Israel shall cleave everyone to the inheritance of the tribe of his fathers. ^7

Every daughter, who possesses an inheritance in any tribe of the children of [[people/Jacob|Israel]], shall be wife to one of the family of the tribe of her father, that the children of Israel may possess every man the inheritance of his fathers. ^8

So shall no inheritance remove from one tribe to another tribe; for the tribes of the children of [[people/Jacob|Israel]] shall cleave everyone to his own inheritance. ^9

Even as Yahweh commanded [[people/Moses|Moses]], so did the daughters of [[people/Zelophehad|Zelophehad]]: ^10

for [[people/Mahlah|Mahlah]], [[people/Tirzah|Tirzah]], and [[people/Hoglah|Hoglah]], and [[people/Milcah_2|Milcah]], and [[people/Noah_2|Noah]], the daughters of [[people/Zelophehad|Zelophehad]], were married to their father's brothers' sons. ^11

They were married into the families of the sons of [[people/Manasseh|Manasseh]] the son of [[people/Joseph|Joseph]]; and their inheritance remained in the tribe of the family of their father. ^12

These are the commandments and the ordinances which Yahweh commanded by [[people/Moses|Moses]] to the children of [[people/Jacob|Israel]] in the plains of Moab by the Jordan at Jericho. ^13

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