---
type: chapter
book: Judges 
book_id: 7 
chapter: 1
verses: 36
---
# Judges 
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
## Chapter 1
It happened after the death of [[people/Joshua|Joshua]], the children of [[people/Jacob|Israel]] asked of Yahweh, saying, Who shall go up for us first against the Canaanites, to fight against them? ^1

Yahweh said, Judah shall go up:  behold, I have delivered the land into his hand. ^2

Judah said to Simeon his brother, Come up with me into my lot, that we may fight against the Canaanites; and I likewise will go with you into your lot.  So Simeon went with him. ^3

Judah went up; and Yahweh delivered the Canaanites and the Perizzites into their hand:  and they struck of them in Bezek ten thousand men. ^4

They found Adoni-Bezek in Bezek; and they fought against him, and they struck the Canaanites and the Perizzites. ^5

But Adoni-Bezek fled; and they pursued after him, and caught him, and cut off his thumbs and his great toes. ^6

Adoni-Bezek said, "Seventy kings, having their thumbs and their great toes cut off, gathered [their food] under my table: as I have done, so [[people/YHVH|God]] has requited me."  They brought him to Jerusalem, and he died there. ^7

The children of [[people/Judah|Judah]] fought against Jerusalem, and took it, and struck it with the edge of the sword, and set the city on fire. ^8

Afterward the children of [[people/Judah|Judah]] went down to fight against the Canaanites who lived in the hill country, and in the South, and in the lowland. ^9

Judah went against the Canaanites who lived in Hebron (now the name of Hebron before was Kiriath Arba); and they struck Sheshai, and Ahiman, and Talmai. ^10

From there he went against the inhabitants of Debir. (Now the name of Debir before was Kiriath Sepher.) ^11

[[people/Caleb|Caleb]] said, He who strikes Kiriath Sepher, and takes it, to him will I give [[people/Achsah|Achsah]] my daughter as wife. ^12

[[people/Othniel|Othniel]] the son of [[people/Kenaz_2|Kenaz]], [[people/Caleb|Caleb]]'s younger brother, took it: and he gave him [[people/Achsah|Achsah]] his daughter as wife. ^13

It happened, when she came [to him], that she moved him to ask of her father a field:  and she alighted from off her donkey; and [[people/Caleb|Caleb]] said to her, What would you? ^14

She said to him, Give me a blessing; for that you have set me in the land of the South, give me also springs of water. [[people/Caleb|Caleb]] gave her the upper springs and the lower springs. ^15

The children of [[people/Reuel_2|the Kenite]], [[people/Moses|Moses]]' brother-in-law, went up out of the city of palm trees with the children of [[people/Judah|Judah]] into the wilderness of Judah, which is in the south of Arad; and they went and lived with the people. ^16

Judah went with Simeon his brother, and they struck the Canaanites who inhabited Zephath, and utterly destroyed it. The name of the city was called Hormah. ^17

Also Judah took Gaza with the border of it, and Ashkelon with the border of it, and Ekron with the border of it. ^18

Yahweh was with Judah; and drove out [the inhabitants of] the hill country; for he could not drive out the inhabitants of the valley, because they had chariots of iron. ^19

They gave Hebron to [[people/Caleb|Caleb]], as [[people/Moses|Moses]] had spoken: and he drove out there the three sons of [[people/Anak|Anak]]. ^20

The children of [[people/Benjamin|Benjamin]] did not drive out the Jebusites who inhabited Jerusalem; but the Jebusites dwell with the children of Benjamin in Jerusalem to this day. ^21

The house of [[people/Joseph|Joseph]], they also went up against Bethel; and Yahweh was with them. ^22

The house of [[people/Joseph|Joseph]] sent to spy out Bethel.  (Now the name of the city before was Luz.) ^23

The watchers saw a man come forth out of the city, and they said to him, Show us, we pray you, the entrance into the city, and we will deal kindly with you. ^24

He shown them the entrance into the city; and they struck the city with the edge of the sword; but they let the man go and all his family. ^25

The man went into the land of the Hittites, and built a city, and called the name of it Luz, which is the name of it to this day. ^26

Manasseh did not drive out [the inhabitants of] Beth Shean and its towns, nor [of] Taanach and its towns, nor the inhabitants of Dor and its towns, nor the inhabitants of Ibleam and its towns, nor the inhabitants of Megiddo and its towns; but the Canaanites would dwell in that land. ^27

It happened, when Israel had grown strong, that they put the Canaanites to forced labor, and did not utterly drive them out. ^28

Ephraim didn't drive out the Canaanites who lived in Gezer; but the Canaanites lived in Gezer among them. ^29

Zebulun didn't drive out the inhabitants of Kitron, nor the inhabitants of Nahalol; but the Canaanites lived among them, and became subject to forced labor. ^30

Asher didn't drive out the inhabitants of Acco, nor the inhabitants of Sidon, nor of Ahlab, nor of Achzib, nor of Helbah, nor of Aphik, nor of Rehob; ^31

but the Asherites lived among the Canaanites, the inhabitants of the land; for they did not drive them out. ^32

Naphtali didn't drive out the inhabitants of Beth Shemesh, nor the inhabitants of Beth Anath; but he lived among the Canaanites, the inhabitants of the land: nevertheless the inhabitants of Beth Shemesh and of Beth Anath became subject to forced labor. ^33

The Amorites forced the children of [[people/Dan|Dan]] into the hill country; for they would not allow them to come down to the valley; ^34

but the Amorites would dwell in Mount Heres, in Aijalon, and in Shaalbim:  yet the hand of the house of [[people/Joseph|Joseph]] prevailed, so that they became subject to forced labor. ^35

The border of the Amorites was from the ascent of Akrabbim, from the rock, and upward. ^36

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