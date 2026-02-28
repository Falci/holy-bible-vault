---
type: chapter
book: Numbers 
book_id: 4 
chapter: 32
verses: 42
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
## Chapter 32
Now the children of [[people/Reuben|Reuben]] and the children of [[people/Gad|Gad]] had a very great multitude of livestock:  and when they saw the land of Jazer, and the land of Gilead, that behold, the place was a place for livestock; ^1

the children of [[people/Gad|Gad]] and the children of [[people/Reuben|Reuben]] came and spoke to [[people/Moses|Moses]], and to [[people/Eleazar|Eleazar]] the priest, and to the princes of the congregation, saying, ^2

Ataroth, and Dibon, and Jazer, and Nimrah, and Heshbon, and Elealeh, and Sebam, and Nebo, and Beon, ^3

the land which Yahweh struck before the congregation of [[people/Jacob|Israel]], is a land for livestock; and your servants have livestock. ^4

They said, If we have found favor in your sight, let this land be given to your servants for a possession; don't bring us over the Jordan. ^5

[[people/Moses|Moses]] said to the children of [[people/Gad|Gad]], and to the children of [[people/Reuben|Reuben]], Shall your brothers go to the war, and shall you sit here? ^6

Why discourage you the heart of the children of [[people/Jacob|Israel]] from going over into the land which Yahweh has given them? ^7

Thus did your fathers, when I sent them from Kadesh Barnea to see the land. ^8

For when they went up to the valley of Eshcol, and saw the land, they discouraged the heart of the children of [[people/Jacob|Israel]], that they should not go into the land which Yahweh had given them. ^9

Yahweh's anger was kindled in that day, and he swore, saying, ^10

Surely none of the men who came up out of Egypt, from twenty years old and upward, shall see the land which I swore to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]]; because they have not wholly followed me: ^11

save [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]] the Kenizzite, and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]; because they have wholly followed Yahweh. ^12

Yahweh's anger was kindled against Israel, and he made them wander back and forth in the wilderness forty years, until all the generation, who had done evil in the sight of Yahweh, was consumed. ^13

Behold, you are risen up in your fathers' place, an increase of sinful men, to augment yet the fierce anger of Yahweh toward Israel. ^14

For if you turn away from after him, he will yet again leave them in the wilderness; and you will destroy all this people. ^15

They came near to him, and said, We will build sheepfolds here for our livestock, and cities for our little ones: ^16

but we ourselves will be ready armed to go before the children of [[people/Jacob|Israel]], until we have brought them to their place: and our little ones shall dwell in the fortified cities because of the inhabitants of the land. ^17

We will not return to our houses, until the children of [[people/Jacob|Israel]] have inherited every man his inheritance. ^18

For we will not inherit with them on the other side of the Jordan, and forward; because our inheritance is fallen to us on this side of the Jordan eastward. ^19

[[people/Moses|Moses]] said to them, If you will do this thing, if you will arm yourselves to go before Yahweh to the war, ^20

and every armed man of you will pass over the Jordan before Yahweh, until he has driven out his enemies from before him, ^21

and the land is subdued before Yahweh; then afterward you shall return, and be guiltless towards Yahweh, and towards Israel; and this land shall be to you for a possession before Yahweh. ^22

But if you will not do so, behold, you have sinned against Yahweh; and be sure your sin will find you out. ^23

Build you cities for your little ones, and folds for your sheep; and do that which has proceeded out of your mouth. ^24

The children of [[people/Gad|Gad]] and the children of [[people/Reuben|Reuben]] spoke to [[people/Moses|Moses]], saying, Your servants will do as my lord commands. ^25

Our little ones, our wives, our flocks, and all our livestock, shall be there in the cities of Gilead; ^26

but your servants will pass over, every man who is armed for war, before Yahweh to battle, as my lord says. ^27

So [[people/Moses|Moses]] gave charge concerning them to [[people/Eleazar|Eleazar]] the priest, and to [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and to the heads of the fathers' [houses] of the tribes of the children of Israel. ^28

[[people/Moses|Moses]] said to them, If the children of [[people/Gad|Gad]] and the children of [[people/Reuben|Reuben]] will pass with you over the Jordan, every man who is armed to battle, before Yahweh, and the land shall be subdued before you; then you shall give them the land of Gilead for a possession: ^29

but if they will not pass over with you armed, they shall have possessions among you in the land of Canaan. ^30

The children of [[people/Gad|Gad]] and the children of [[people/Reuben|Reuben]] answered, saying, As Yahweh has said to your servants, so will we do. ^31

We will pass over armed before Yahweh into the land of Canaan, and the possession of our inheritance [shall remain] with us beyond the Jordan. ^32

[[people/Moses|Moses]] gave to them, even to the children of [[people/Gad|Gad]], and to the children of [[people/Reuben|Reuben]], and to the half-tribe of [[people/Manasseh|Manasseh]] the son of [[people/Joseph|Joseph]], the kingdom of [[people/Sihon|Sihon]] king of the Amorites, and the kingdom of [[people/Og|Og]] king of Bashan, the land, according to the cities of it with [their] borders, even the cities of the land round about. ^33

The children of [[people/Gad|Gad]] built Dibon, and Ataroth, and Aroer, ^34

and Atrothshophan, and Jazer, and Jogbehah, ^35

and Beth Nimrah, and Beth Haran:  fortified cities, and folds for sheep. ^36

The children of [[people/Reuben|Reuben]] built Heshbon, and Elealeh, and Kiriathaim, ^37

and Nebo, and Baal Meon, (their names being changed), and Sibmah: and they gave other names to the cities which they built. ^38

The children of [[people/Machir|Machir]] the son of [[people/Manasseh|Manasseh]] went to Gilead, and took it, and dispossessed the Amorites who were therein. ^39

[[people/Moses|Moses]] gave Gilead to [[people/Machir|Machir]] the son of [[people/Manasseh|Manasseh]]; and he lived therein. ^40

[[people/Jair|Jair]] the son of [[people/Manasseh|Manasseh]] went and took the towns of it, and called them Havvoth Jair. ^41

[[people/Nobah|Nobah]] went and took Kenath, and the villages of it, and called it Nobah, after his own name. ^42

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