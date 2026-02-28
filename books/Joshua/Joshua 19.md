---
type: chapter
book: Joshua 
book_id: 6 
chapter: 19
verses: 51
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
## Chapter 19
The second lot came out for [[people/Simeon|Simeon]], even for the tribe of the children of Simeon according to their families: and their inheritance was in the midst of the inheritance of the children of [[people/Judah|Judah]]. ^1

They had for their inheritance Beersheba, or Sheba, and Moladah, ^2

and Hazar Shual, and Balah, and Ezem, ^3

and Eltolad, and Bethul, and Hormah, ^4

and Ziklag, and Beth Marcaboth, and Hazar Susah, ^5

and Beth Lebaoth, and Sharuhen; thirteen cities with their villages: ^6

Ain, Rimmon, and Ether, and Ashan; four cities with their villages: ^7

and all the villages that were round about these cities to Baalath Beer, Ramah of the South.  This is the inheritance of the tribe of the children of [[people/Simeon|Simeon]] according to their families. ^8

Out of the part of the children of [[people/Judah|Judah]] was the inheritance of the children of [[people/Simeon|Simeon]]; for the portion of the children of Judah was too much for them:  therefore the children of Simeon had inheritance in the midst of their inheritance. ^9

The third lot came up for the children of [[people/Zebulun|Zebulun]] according to their families; and the border of their inheritance was to Sarid; ^10

and their border went up westward, even to Maralah, and reached to Dabbesheth; and it reached to the brook that is before Jokneam; ^11

and it turned from Sarid eastward toward the sunrise to the border of Chisloth Tabor; and it went out to Daberath, and went up to Japhia; ^12

and from there it passed along eastward to Gath Hepher, to Ethkazin; and it went out at Rimmon which stretches to Neah; ^13

and the border turned about it on the north to Hannathon; and the goings out of it were at the valley of Iphtah El; ^14

and Kattath, and Nahalal, and Shimron, and Idalah, and Bethlehem: twelve cities with their villages. ^15

This is the inheritance of the children of [[people/Zebulun|Zebulun]] according to their families, these cities with their villages. ^16

The fourth lot came out for [[people/Issachar|Issachar]], even for the children of Issachar according to their families. ^17

Their border was to Jezreel, and Chesulloth, and Shunem, ^18

and Hapharaim, and Shion, and Anaharath, ^19

and Rabbith, and Kishion, and Ebez, ^20

and Remeth, and Engannim, and En Haddah, and Beth Pazzez, ^21

and the border reached to Tabor, and Shahazumah, and Beth Shemesh; and the goings out of their border were at the Jordan: sixteen cities with their villages. ^22

This is the inheritance of the tribe of the children of [[people/Issachar|Issachar]] according to their families, the cities with their villages. ^23

The fifth lot came out for the tribe of the children of [[people/Asher|Asher]] according to their families. ^24

Their border was Helkath, and Hali, and Beten, and Achshaph, ^25

and Allammelech, and Amad, and Mishal; and it reached to Carmel westward, and to Shihorlibnath; ^26

and it turned toward the sunrise to Beth Dagon, and reached to Zebulun, and to the valley of Iphtah El northward to Beth Emek and Neiel; and it went out to Cabul on the left hand, ^27

and Ebron, and Rehob, and Hammon, and Kanah, even to great Sidon; ^28

and the border turned to Ramah, and to the fortified city of Tyre; and the border turned to Hosah; and the goings out of it were at the sea by the region of Achzib; ^29

Ummah also, and Aphek, and Rehob:  twenty-two cities with their villages. ^30

This is the inheritance of the tribe of the children of [[people/Asher|Asher]] according to their families, these cities with their villages. ^31

The sixth lot came out for the children of [[people/Naphtali|Naphtali]], even for the children of Naphtali according to their families. ^32

Their border was from Heleph, from the oak in Zaanannim, and Adaminekeb, and Jabneel, to Lakkum; and the goings out of it were at the Jordan; ^33

and the border turned westward to Aznoth Tabor, and went out from there to Hukkok; and it reached to Zebulun on the south, and reached to Asher on the west, and to Judah at the Jordan toward the sunrise. ^34

The fortified cities were Ziddim, Zer, and Hammath, Rakkath, and Chinnereth, ^35

and Adamah, and Ramah, and Hazor, ^36

and Kedesh, and Edrei, and En Hazor, ^37

Iron, and Migdal El, Horem, and Beth Anath, and Beth Shemesh; nineteen cities with their villages. ^38

This is the inheritance of the tribe of the children of [[people/Naphtali|Naphtali]] according to their families, the cities with their villages. ^39

The seventh lot came out for the tribe of the children of [[people/Dan|Dan]] according to their families. ^40

The border of their inheritance was Zorah, and Eshtaol, and Irshemesh, ^41

and Shaalabbin, and Aijalon, and Ithlah, ^42

and Elon, and Timnah, and Ekron, ^43

and Eltekeh, and Gibbethon, and Baalath, ^44

and Jehud, and Bene Berak, and Gath Rimmon, ^45

and Me Jarkon, and Rakkon, with the border over against Joppa. ^46

The border of the children of [[people/Dan|Dan]] went out beyond them; for the children of Dan went up and fought against Leshem, and took it, and struck it with the edge of the sword, and possessed it, and lived therein, and called Leshem, Dan, after the name of Dan their father. ^47

This is the inheritance of the tribe of the children of [[people/Dan|Dan]] according to their families, these cities with their villages. ^48

So they made an end of distributing the land for inheritance by the borders of it; and the children of [[people/Jacob|Israel]] gave an inheritance to [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] in the midst of them: ^49

according to the commandment of Yahweh they gave him the city which he asked, even Timnathserah in the hill country of Ephraim; and he built the city, and lived therein. ^50

These are the inheritances, which [[people/Eleazar|Eleazar]] the priest, and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and the heads of the fathers' [houses] of the tribes of the children of [[people/Jacob|Israel]], distributed for inheritance by lot in Shiloh before Yahweh, at the door of the tent of meeting. So they made an end of dividing the land. ^51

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