---
type: chapter
book: Numbers 
book_id: 4 
chapter: 34
verses: 29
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
## Chapter 34
Yahweh spoke to [[people/Moses|Moses]], saying, ^1

Command the children of [[people/Jacob|Israel]], and tell them, When you come into the land of Canaan (this is the land that shall fall to you for an inheritance, even the land of Canaan according to the borders of it), ^2

then your south quarter shall be from the wilderness of Zin along by the side of Edom, and your south border shall be from the end of the Salt Sea eastward; ^3

and your border shall turn about southward of the ascent of Akrabbim, and pass along to Zin; and the goings out of it shall be southward of Kadesh Barnea; and it shall go forth to Hazar Addar, and pass along to Azmon; ^4

and the border shall turn about from Azmon to the brook of Egypt, and the goings out of it shall be at the sea. ^5

For the western border, you shall have the great sea and the border [of it]: this shall be your west border. ^6

This shall be your north border:  from the great sea you shall mark out for you Mount Hor; ^7

from Mount Hor you shall mark out to the entrance of Hamath; and the goings out of the border shall be at Zedad; ^8

and the border shall go forth to Ziphron, and the goings out of it shall be at Hazar Enan:  this shall be your north border. ^9

You shall mark out your east border from Hazar Enan to Shepham; ^10

and the border shall go down from Shepham to Riblah, on the east side of Ain; and the border shall go down, and shall reach to the side of the sea of Chinnereth eastward; ^11

and the border shall go down to the Jordan, and the goings out of it shall be at the Salt Sea.  This shall be your land according to the borders of it round about. ^12

[[people/Moses|Moses]] commanded the children of [[people/Jacob|Israel]], saying, This is the land which you shall inherit by lot, which Yahweh has commanded to give to the nine tribes, and to the half-tribe; ^13

for the tribe of the children of [[people/Reuben|Reuben]] according to their fathers' houses, and the tribe of the children of [[people/Gad|Gad]] according to their fathers' houses, have received, and the half-tribe of [[people/Manasseh|Manasseh]] have received, their inheritance: ^14

the two tribes and the half-tribe have received their inheritance beyond the Jordan at Jericho eastward, toward the sunrise. ^15

Yahweh spoke to [[people/Moses|Moses]], saying, ^16

These are the names of the men who shall divide the land to you for inheritance:  [[people/Eleazar|Eleazar]] the priest, and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]. ^17

You shall take one prince of every tribe, to divide the land for inheritance. ^18

These are the names of the men:  Of the tribe of [[people/Judah|Judah]], [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]]. ^19

Of the tribe of the children of [[people/Simeon|Simeon]], Shemuel the son of [[people/Ammihud_2|Ammihud]]. ^20

Of the tribe of [[people/Benjamin|Benjamin]], [[people/Elidad|Elidad]] the son of [[people/Chislon|Chislon]]. ^21

Of the tribe of the children of [[people/Dan|Dan]] a prince, [[people/Bukki|Bukki]] the son of [[people/Jogli|Jogli]]. ^22

Of the children of [[people/Joseph|Joseph]]:  of the tribe of the children of [[people/Manasseh|Manasseh]] a prince, [[people/Hanniel|Hanniel]] the son of [[people/Ephod|Ephod]]. ^23

Of the tribe of the children of [[people/Ephraim|Ephraim]] a prince, [[people/Kemuel_2|Kemuel]] the son of [[people/Shiphtan|Shiphtan]]. ^24

Of the tribe of the children of [[people/Zebulun|Zebulun]] a prince, [[people/Elizaphan|Elizaphan]] the son of [[people/Parnach|Parnach]]. ^25

Of the tribe of the children of [[people/Issachar|Issachar]] a prince, [[people/Paltiel|Paltiel]] the son of [[people/Azzan|Azzan]]. ^26

Of the tribe of the children of [[people/Asher|Asher]] a prince, [[people/Ahihud|Ahihud]] the son of [[people/Shelomi|Shelomi]]. ^27

Of the tribe of the children of [[people/Naphtali|Naphtali]] a prince, [[people/Pedahel|Pedahel]] the son of [[people/Ammihud_3|Ammihud]]. ^28

These are they whom Yahweh commanded to divide the inheritance to the children of [[people/Jacob|Israel]] in the land of Canaan. ^29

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