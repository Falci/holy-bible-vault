---
type: chapter
book: Joshua 
book_id: 6 
chapter: 21
verses: 45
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
## Chapter 21
Then came near the heads of fathers' [houses] of the Levites to [[people/Eleazar|Eleazar]] the priest, and to [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and to the heads of fathers' [houses] of the tribes of the children of [[people/Jacob|Israel]]; ^1

and they spoke to them at Shiloh in the land of Canaan, saying, Yahweh commanded [[people/Moses|Moses]] to give us cities to dwell in, with the suburbs of it for our livestock. ^2

The children of [[people/Jacob|Israel]] gave to the Levites out of their inheritance, according to the commandment of Yahweh, these cities with their suburbs. ^3

The lot came out for the families of the Kohathites: and the children of [[people/Aaron|Aaron]] the priest, who were of the Levites, had by lot out of the tribe of [[people/Judah|Judah]], and out of the tribe of the Simeonites, and out of the tribe of [[people/Benjamin|Benjamin]], thirteen cities. ^4

The rest of the children of [[people/Kohath|Kohath]] had by lot out of the families of the tribe of [[people/Ephraim|Ephraim]], and out of the tribe of [[people/Dan|Dan]], and out of the half-tribe of [[people/Manasseh|Manasseh]], ten cities. ^5

The children of [[people/Gershon|Gershon]] had by lot out of the families of the tribe of [[people/Issachar|Issachar]], and out of the tribe of [[people/Asher|Asher]], and out of the tribe of [[people/Naphtali|Naphtali]], and out of the half-tribe of [[people/Manasseh|Manasseh]] in Bashan, thirteen cities. ^6

The children of [[people/Merari|Merari]] according to their families had out of the tribe of [[people/Reuben|Reuben]], and out of the tribe of [[people/Gad|Gad]], and out of the tribe of [[people/Zebulun|Zebulun]], twelve cities. ^7

The children of [[people/Jacob|Israel]] gave by lot to the Levites these cities with their suburbs, as Yahweh commanded by [[people/Moses|Moses]]. ^8

They gave out of the tribe of the children of [[people/Judah|Judah]], and out of the tribe of the children of [[people/Simeon|Simeon]], these cities which are [here] mentioned by name: ^9

and they were for the children of [[people/Aaron|Aaron]], of the families of the Kohathites, who were of the children of [[people/Levi|Levi]]; for theirs was the first lot. ^10

They gave them Kiriath Arba, [which Arba was] the father of [[people/Anak|Anak]] (the same is Hebron), in the hill country of Judah, with the suburbs of it round about it. ^11

But the fields of the city, and the villages of it, gave they to [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] for his possession. ^12

To the children of [[people/Aaron|Aaron]] the priest they gave Hebron with its suburbs, the city of refuge for the manslayer, and Libnah with its suburbs, ^13

and Jattir with its suburbs, and Eshtemoa with its suburbs, ^14

and Holon with its suburbs, and Debir with its suburbs, ^15

and Ain with its suburbs, and Juttah with its suburbs, [and] Beth Shemesh with its suburbs; nine cities out of those two tribes. ^16

Out of the tribe of [[people/Benjamin|Benjamin]], Gibeon with its suburbs, Geba with its suburbs, ^17

Anathoth with its suburbs, and Almon with its suburbs; four cities. ^18

All the cities of the children of [[people/Aaron|Aaron]], the priests, were thirteen cities with their suburbs. ^19

The families of the children of [[people/Kohath|Kohath]], the Levites, even the rest of the children of Kohath, they had the cities of their lot out of the tribe of [[people/Ephraim|Ephraim]]. ^20

They gave them Shechem with its suburbs in the hill country of Ephraim, the city of refuge for the manslayer, and Gezer with its suburbs, ^21

and Kibzaim with its suburbs, and Beth Horon with its suburbs; four cities. ^22

Out of the tribe of [[people/Dan|Dan]], Elteke with its suburbs, Gibbethon with its suburbs, ^23

Aijalon with its suburbs, Gath Rimmon with its suburbs; four cities. ^24

Out of the half-tribe of [[people/Manasseh|Manasseh]], Taanach with its suburbs, and Gath Rimmon with its suburbs; two cities. ^25

All the cities of the families of the rest of the children of [[people/Kohath|Kohath]] were ten with their suburbs. ^26

To the children of [[people/Gershon|Gershon]], of the families of the Levites, out of the half-tribe of [[people/Manasseh|Manasseh]] [they gave] Golan in Bashan with its suburbs, the city of refuge for the manslayer, and Be Eshterah with its suburbs; two cities. ^27

Out of the tribe of [[people/Issachar|Issachar]], Kishion with its suburbs, Daberath with its suburbs, ^28

Jarmuth with its suburbs, En Gannim with its suburbs; four cities. ^29

Out of the tribe of [[people/Asher|Asher]], Mishal with its suburbs, Abdon with its suburbs, ^30

Helkath with its suburbs, and Rehob with its suburbs; four cities. ^31

Out of the tribe of [[people/Naphtali|Naphtali]], Kedesh in Galilee with its suburbs, the city of refuge for the manslayer, and Hammothdor with its suburbs, and Kartan with its suburbs; three cities. ^32

All the cities of the Gershonites according to their families were thirteen cities with their suburbs. ^33

To the families of the children of [[people/Merari|Merari]], the rest of the Levites, out of the tribe of [[people/Zebulun|Zebulun]], Jokneam with its suburbs, and Kartah with its suburbs, ^34

Dimnah with its suburbs, Nahalal with its suburbs; four cities. ^35

Out of the tribe of [[people/Reuben|Reuben]], Bezer with its suburbs, and Jahaz with its suburbs, ^36

Kedemoth with its suburbs, and Mephaath with its suburbs; four cities. ^37

Out of the tribe of [[people/Gad|Gad]], Ramoth in Gilead with its suburbs, the city of refuge for the manslayer, and Mahanaim with its suburbs, ^38

Heshbon with its suburbs, Jazer with its suburbs; four cities in all. ^39

All [these were] the cities of the children of [[people/Merari|Merari]] according to their families, even the rest of the families of the Levites; and their lot was twelve cities. ^40

All the cities of the Levites in the midst of the possession of the children of [[people/Jacob|Israel]] were forty-eight cities with their suburbs. ^41

These cities were every one with their suburbs round about them: thus it was with all these cities. ^42

So Yahweh gave to Israel all the land which he swore to give to their fathers; and they possessed it, and lived therein. ^43

Yahweh gave them rest round about, according to all that he swore to their fathers:  and there stood not a man of all their enemies before them; Yahweh delivered all their enemies into their hand. ^44

There failed not anything of any good thing which Yahweh had spoken to the house of [[people/Jacob|Israel]]; all came to pass. ^45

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