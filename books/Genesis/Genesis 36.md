---
type: chapter
book: Genesis 
book_id: 1 
chapter: 36
verses: 43
---
# Genesis 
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
Now this is the history of the generations of [[people/Esau|Esau]] (that is, [[people/Esau|Edom]]). ^1

[[people/Esau|Esau]] took his wives from the daughters of [[people/Canaan|Canaan]]:  [[people/Adah|Adah]] the daughter of [[people/Elon|Elon]], the Hittite; and [[people/Judith|Oholibamah]] the daughter of [[people/Beeri|Anah]], the daughter of [[people/Zibeon|Zibeon]], the Hivite; ^2

and [[people/Mahalath|Basemath]], [[people/Ishmael|Ishmael]]'s daughter, sister of [[people/Nebaioth|Nebaioth]]. ^3

[[people/Adah|Adah]] bore to [[people/Esau|Esau]] [[people/Eliphaz|Eliphaz]].  [[people/Mahalath|Basemath]] bore [[people/Reuel|Reuel]]. ^4

[[people/Judith|Oholibamah]] bore [[people/Jeush|Jeush]], [[people/Jalam|Jalam]], and [[people/Korah|Korah]].  These are the sons of [[people/Esau|Esau]], who were born to him in the land of Canaan. ^5

[[people/Esau|Esau]] took his wives, his sons, his daughters, and all the members of his household, with his livestock, all his animals, and all his possessions, which he had gathered in the land of Canaan, and went into a land away from his brother [[people/Jacob|Jacob]]. ^6

For their substance was too great for them to dwell together, and the land of their travels couldn't bear them because of their livestock. ^7

[[people/Esau|Esau]] lived in the hill country of Seir.  Esau is [[people/Esau|Edom]]. ^8

This is the history of the generations of [[people/Esau|Esau]] the father of the Edomites in the hill country of Seir: ^9

these are the names of [[people/Esau|Esau]]'s sons:  [[people/Eliphaz|Eliphaz]], the son of [[people/Adah|Adah]], the wife of Esau; and [[people/Reuel|Reuel]], the son of [[people/Mahalath|Basemath]], the wife of Esau. ^10

The sons of [[people/Eliphaz|Eliphaz]] were [[people/Teman|Teman]], [[people/Omar|Omar]], [[people/Zepho|Zepho]], and [[people/Gatam|Gatam]], and [[people/Kenaz|Kenaz]]. ^11

[[people/Timna|Timna]] was concubine to [[people/Eliphaz|Eliphaz]], [[people/Esau|Esau]]'s son; and she bore to Eliphaz [[people/Amalek|Amalek]].  These are the sons of [[people/Adah|Adah]], Esau's wife. ^12

These are the sons of [[people/Reuel|Reuel]]:  [[people/Nahath|Nahath]], [[people/Zerah|Zerah]], [[people/Shammah|Shammah]], and [[people/Mizzah|Mizzah]]. These were the sons of [[people/Mahalath|Basemath]], [[people/Esau|Esau]]'s wife. ^13

These were the sons of [[people/Judith|Oholibamah]], the daughter of [[people/Beeri|Anah]], the daughter of [[people/Zibeon|Zibeon]], [[people/Esau|Esau]]'s wife:  she bore to Esau [[people/Jeush|Jeush]], [[people/Jalam|Jalam]], and [[people/Korah|Korah]]. ^14

These are the chiefs of the sons of [[people/Esau|Esau]]:  the sons of [[people/Eliphaz|Eliphaz]] the firstborn of Esau:  chief [[people/Teman|Teman]], chief [[people/Omar|Omar]], chief [[people/Zepho|Zepho]], chief [[people/Kenaz|Kenaz]], ^15

chief [[people/Korah_2|Korah]], chief [[people/Gatam|Gatam]], chief [[people/Amalek|Amalek]]:  these are the chiefs who came of [[people/Eliphaz|Eliphaz]] in the land of Edom; these are the sons of [[people/Adah|Adah]]. ^16

These are the sons of [[people/Reuel|Reuel]], [[people/Esau|Esau]]'s son: chief [[people/Nahath|Nahath]], chief [[people/Zerah|Zerah]], chief [[people/Shammah|Shammah]], chief [[people/Mizzah|Mizzah]]: these are the chiefs who came of Reuel in the land of Edom; these are the sons of [[people/Mahalath|Basemath]], Esau's wife. ^17

These are the sons of [[people/Judith|Oholibamah]], [[people/Esau|Esau]]'s wife:  chief [[people/Jeush|Jeush]], chief [[people/Jalam|Jalam]], chief [[people/Korah|Korah]]:  these are the chiefs who came of Oholibamah the daughter of [[people/Beeri|Anah]], Esau's wife. ^18

These are the sons of [[people/Esau|Esau]] (that is, Edom), and these are their chiefs. ^19

These are the sons of [[people/Seir|Seir]] the Horite, the inhabitants of the land: [[people/Lotan|Lotan]], [[people/Shobal|Shobal]], [[people/Zibeon_2|Zibeon]], [[people/Anah|Anah]], ^20

[[people/Dishon|Dishon]], [[people/Ezer|Ezer]], and [[people/Dishan|Dishan]].  These are the chiefs who came of the Horites, the children of [[people/Seir|Seir]] in the land of Edom. ^21

The children of [[people/Lotan|Lotan]] were [[people/Hori|Hori]] and Heman.  Lotan's sister was [[people/Timna|Timna]]. ^22

These are the children of [[people/Shobal|Shobal]]:  [[people/Alvan|Alvan]], [[people/Manahath|Manahath]], [[people/Ebal|Ebal]], [[people/Shepho|Shepho]], and [[people/Onam|Onam]]. ^23

These are the children of [[people/Zibeon_2|Zibeon]]:  [[people/Aiah|Aiah]] and [[people/Beeri|Anah]]. This is Anah who found the hot springs in the wilderness, as he fed the donkeys of Zibeon his father. ^24

These are the children of [[people/Beeri|Anah]]:  [[people/Dishon_2|Dishon]] and [[people/Judith|Oholibamah]], the daughter of Anah. ^25

These are the children of [[people/Dishon_2|Dishon]]:  [[people/Hemdan|Hemdan]], [[people/Eshban|Eshban]], [[people/Ithran|Ithran]], and [[people/Cheran|Cheran]]. ^26

These are the children of [[people/Ezer|Ezer]]:  [[people/Bilhan|Bilhan]], [[people/Zaavan|Zaavan]], and [[people/Akan|Akan]]. ^27

These are the children of [[people/Dishan|Dishan]]:  [[people/Uz_3|Uz]] and [[people/Aran|Aran]]. ^28

These are the chiefs who came of the Horites:  chief [[people/Lotan|Lotan]], chief [[people/Shobal|Shobal]], chief [[people/Zibeon_2|Zibeon]], chief [[people/Anah|Anah]], ^29

chief [[people/Dishon|Dishon]], chief [[people/Ezer|Ezer]], and chief [[people/Dishan|Dishan]]:  these are the chiefs who came of the Horites, according to their chiefs in the land of Seir. ^30

These are the kings who reigned in the land of Edom, before any king reigned over the children of [[people/Jacob|Israel]]. ^31

[[people/Bela|Bela]], the son of [[people/Beor|Beor]], reigned in Edom.  The name of his city was Dinhabah. ^32

[[people/Bela|Bela]] died, and [[people/Jobab_2|Jobab]], the son of [[people/Zerah_2|Zerah]] of Bozrah, reigned in his place. ^33

[[people/Jobab_2|Jobab]] died, and [[people/Husham|Husham]] of the land of the Temanites reigned in his place. ^34

[[people/Husham|Husham]] died, and [[people/Hadad_2|Hadad]], the son of [[people/Bedad|Bedad]], who struck Midian in the field of [[people/Moab|Moab]], reigned in his place. The name of his city was Avith. ^35

[[people/Hadad_2|Hadad]] died, and [[people/Samlah|Samlah]] of Masrekah reigned in his place. ^36

[[people/Samlah|Samlah]] died, and [[people/Shaul|Shaul]] of Rehoboth by the river, reigned in his place. ^37

[[people/Shaul|Shaul]] died, and Baal Hanan, the son of [[people/Achbor|Achbor]] reigned in his place. ^38

Baal Hanan the son of [[people/Achbor|Achbor]] died, and [[people/Hadar|Hadar]] reigned in his place. The name of his city was Pau.  His wife's name was [[people/Mehetabel|Mehetabel]], the daughter of [[people/Matred|Matred]], the daughter of [[people/Mezahab|Mezahab]]. ^39

These are the names of the chiefs who came from [[people/Esau|Esau]], according to their families, after their places, and by their names: chief [[people/Timna_2|Timna]], chief [[people/Alvah|Alvah]], chief [[people/Jetheth|Jetheth]], ^40

chief [[people/Oholibamah|Oholibamah]], chief [[people/Elah|Elah]], chief [[people/Pinon|Pinon]], ^41

chief [[people/Kenaz|Kenaz]], chief [[people/Teman|Teman]], chief [[people/Mibzar|Mibzar]], ^42

chief [[people/Magdiel|Magdiel]], and chief [[people/Iram|Iram]].  These are the chiefs of [[people/Esau|Edom]], according to their habitations in the land of their possession. This is [[people/Esau|Esau]], the father of the Edomites. ^43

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