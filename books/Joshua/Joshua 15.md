---
type: chapter
book: Joshua 
book_id: 6 
chapter: 15
verses: 63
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
## Chapter 15
The lot for the tribe of the children of [[people/Judah|Judah]] according to their families was to the border of Edom, even to the wilderness of Zin southward, at the uttermost part of the south. ^1

Their south border was from the uttermost part of the Salt Sea, from the bay that looks southward; ^2

and it went out southward of the ascent of Akrabbim, and passed along to Zin, and went up by the south of Kadesh Barnea, and passed along by Hezron, and went up to Addar, and turned about to Karka; ^3

and it passed along to Azmon, and went out at the brook of Egypt; and the goings out of the border were at the sea: this shall be your south border. ^4

The east border was the Salt Sea, even to the end of the Jordan. The border of the north quarter was from the bay of the sea at the end of the Jordan; ^5

and the border went up to Beth Hoglah, and passed along by the north of Beth Arabah; and the border went up to the stone of [[people/Bohan|Bohan]] the son of [[people/Reuben|Reuben]]; ^6

and the border went up to Debir from the valley of Achor, and so northward, looking toward Gilgal, that is over against the ascent of Adummim, which is on the south side of the river; and the border passed along to the waters of En Shemesh, and the goings out of it were at En Rogel; ^7

and the border went up by the valley of the son of Hinnom to the side of the Jebusite southward (the same is Jerusalem); and the border went up to the top of the mountain that lies before the valley of Hinnom westward, which is at the uttermost part of the valley of Rephaim northward; ^8

and the border extended from the top of the mountain to the spring of the waters of Nephtoah, and went out to the cities of Mount Ephron; and the border extended to Baalah (the same is Kiriath Jearim); ^9

and the border turned about from Baalah westward to Mount Seir, and passed along to the side of Mount Jearim on the north (the same is Chesalon), and went down to Beth Shemesh, and passed along by Timnah; ^10

and the border went out to the side of Ekron northward; and the border extended to Shikkeron, and passed along to Mount Baalah, and went out at Jabneel; and the goings out of the border were at the sea. ^11

The west border was to the great sea, and the border [of it]. This is the border of the children of [[people/Judah|Judah]] round about according to their families. ^12

To [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] he gave a portion among the children of [[people/Judah|Judah]], according to the commandment of Yahweh to [[people/Joshua|Joshua]], even Kiriath Arba, [which Arba was] the father of [[people/Anak|Anak]] (the same is Hebron). ^13

[[people/Caleb|Caleb]] drove out there the three sons of [[people/Anak|Anak]]:  [[people/Sheshai|Sheshai]], and [[people/Ahiman|Ahiman]], and [[people/Talmai|Talmai]], the children of Anak. ^14

He went up there against the inhabitants of Debir: now the name of Debir before was Kiriath Sepher. ^15

[[people/Caleb|Caleb]] said, He who strikes Kiriath Sepher, and takes it, to him will I give [[people/Achsah|Achsah]] my daughter as wife. ^16

[[people/Othniel|Othniel]] the son of [[people/Kenaz_2|Kenaz]], the brother of [[people/Caleb|Caleb]], took it: and he gave him [[people/Achsah|Achsah]] his daughter as wife. ^17

It happened, when she came [to him], that she moved him to ask of her father a field:  and she alighted from off her donkey; and [[people/Caleb|Caleb]] said, What would you? ^18

She said, Give me a blessing; for that you have set me in the land of the South, give me also springs of water. He gave her the upper springs and the lower springs. ^19

This is the inheritance of the tribe of the children of [[people/Judah|Judah]] according to their families. ^20

The uttermost cities of the tribe of the children of [[people/Judah|Judah]] toward the border of Edom in the South were Kabzeel, and Eder, and Jagur, ^21

and Kinah, and Dimonah, and Adadah, ^22

and Kedesh, and Hazor, and Ithnan, ^23

Ziph, and Telem, and Bealoth, ^24

Hazor Hadattah, Kerioth, Hezron (the same is Hazor), ^25

Amam, and Shema, and Moladah, ^26

and Hazar Gaddah, and Heshmon, and Beth Pelet, ^27

and Hazar Shual, and Beersheba, and Biziothiah, ^28

Baalah, and Iim, and Ezem, ^29

and Eltolad, and Chesil, and Hormah, ^30

and Ziklag, and Madmannah, and Sansannah, ^31

and Lebaoth, and Shilhim, and Ain, and Rimmon:  all the cities are twenty-nine, with their villages. ^32

In the lowland, Eshtaol, and Zorah, and Ashnah, ^33

and Zanoah, and En Gannim, Tappuah, and Enam, ^34

Jarmuth, and Adullam, Socoh, and Azekah, ^35

and Shaaraim, and Adithaim, and Gederah, and Gederothaim; fourteen cities with their villages. ^36

Zenan, and Hadashah, and Migdal Gad, ^37

and Dilean, and Mizpeh, and Joktheel, ^38

Lachish, and Bozkath, and Eglon, ^39

and Cabbon, and Lahmam, and Chitlish, ^40

and Gederoth, Beth Dagon, and Naamah, and Makkedah; sixteen cities with their villages. ^41

Libnah, and Ether, and Ashan, ^42

and Iphtah, and Ashnah, and Nezib, ^43

and Keilah, and Achzib, and Mareshah; nine cities with their villages. ^44

Ekron, with its towns and its villages; ^45

from Ekron even to the sea, all that were by the side of Ashdod, with their villages. ^46

Ashdod, its towns and its villages; Gaza, its towns and its villages; to the brook of Egypt, and the great sea, and the border [of it]. ^47

In the hill country, Shamir, and Jattir, and Socoh, ^48

and Dannah, and Kiriath Sannah (the same is Debir), ^49

and Anab, and Eshtemoh, and Anim, ^50

and Goshen, and Holon, and Giloh; eleven cities with their villages. ^51

Arab, and Dumah, and Eshan, ^52

and Janim, and Beth Tappuah, and Aphekah, ^53

and Humtah, and Kiriath Arba (the same is Hebron), and Zior; nine cities with their villages. ^54

Maon, Carmel, and Ziph, and Jutah, ^55

and Jezreel, and Jokdeam, and Zanoah, ^56

Kain, Gibeah, and Timnah; ten cities with their villages. ^57

Halhul, Beth Zur, and Gedor, ^58

and Maarath, and Beth Anoth, and Eltekon; six cities with their villages. ^59

Kiriath Baal (the same is Kiriath Jearim), and Rabbah; two cities with their villages. ^60

In the wilderness, Beth Arabah, Middin, and Secacah, ^61

and Nibshan, and the City of Salt, and En Gedi; six cities with their villages. ^62

As for the Jebusites, the inhabitants of Jerusalem, the children of [[people/Judah|Judah]] couldn't drive them out:  but the Jebusites dwell with the children of Judah at Jerusalem to this day. ^63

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