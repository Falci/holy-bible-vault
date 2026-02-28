---
type: chapter
book: Joshua 
book_id: 6 
chapter: 17
verses: 18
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
## Chapter 17
[This] was the lot for the tribe of [[people/Manasseh|Manasseh]]; for he was the firstborn of [[people/Joseph|Joseph]].  As for [[people/Machir|Machir]] the firstborn of Manasseh, the father of [[people/Gilead|Gilead]], because he was a man of war, therefore he had Gilead and Bashan. ^1

So [the lot] was for the rest of the children of [[people/Manasseh|Manasseh]] according to their families:  for the children of [[people/Iezer|Abiezer]], and for the children of [[people/Helek|Helek]], and for the children of [[people/Asriel|Asriel]], and for the children of [[people/Shechem_2|Shechem]], and for the children of [[people/Hepher|Hepher]], and for the children of [[people/Shemida|Shemida]]:  these were the male children of Manasseh the son of [[people/Joseph|Joseph]] according to their families. ^2

But [[people/Zelophehad|Zelophehad]], the son of [[people/Hepher|Hepher]], the son of [[people/Gilead|Gilead]], the son of [[people/Machir|Machir]], the son of [[people/Manasseh|Manasseh]], had no sons, but daughters:  and these are the names of his daughters: [[people/Mahlah|Mahlah]], and [[people/Noah_2|Noah]], [[people/Hoglah|Hoglah]], [[people/Milcah_2|Milcah]], and [[people/Tirzah|Tirzah]]. ^3

They came near before [[people/Eleazar|Eleazar]] the priest, and before [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and before the princes, saying, Yahweh commanded [[people/Moses|Moses]] to give us an inheritance among our brothers: therefore according to the commandment of Yahweh he gave them an inheritance among the brothers of their father. ^4

There fell ten parts to Manasseh, besides the land of Gilead and Bashan, which is beyond the Jordan; ^5

because the daughters of [[people/Manasseh|Manasseh]] had an inheritance among his sons. The land of Gilead belonged to the rest of the sons of Manasseh. ^6

The border of Manasseh was from Asher to Michmethath, which is before Shechem; and the border went along to the right hand, to the inhabitants of En Tappuah. ^7

The land of Tappuah belonged to Manasseh; but Tappuah on the border of Manasseh belonged to the children of [[people/Ephraim|Ephraim]]. ^8

The border went down to the brook of Kanah, southward of the brook: these cities belonged to Ephraim among the cities of Manasseh: and the border of Manasseh was on the north side of the brook, and the goings out of it were at the sea: ^9

southward it was Ephraim's, and northward it was Manasseh's, and the sea was his border; and they reached to Asher on the north, and to Issachar on the east. ^10

Manasseh had in Issachar and in Asher Beth Shean and its towns, and Ibleam and its towns, and the inhabitants of Dor and its towns, and the inhabitants of Endor and its towns, and the inhabitants of Taanach and its towns, and the inhabitants of Megiddo and its towns, even the three heights. ^11

Yet the children of [[people/Manasseh|Manasseh]] couldn't drive out [the inhabitants of] those cities; but the Canaanites would dwell in that land. ^12

It happened, when the children of [[people/Jacob|Israel]] had grown strong, that they put the Canaanites to forced labor, and didn't utterly drive them out. ^13

The children of [[people/Joseph|Joseph]] spoke to [[people/Joshua|Joshua]], saying, Why have you given me but one lot and one part for an inheritance, seeing I am a great people, because hitherto Yahweh has blessed me? ^14

[[people/Joshua|Joshua]] said to them, If you are a great people, go up to the forest, and cut down for yourself there in the land of the Perizzites and of the Rephaim; since the hill country of Ephraim is too narrow for you. ^15

The children of [[people/Joseph|Joseph]] said, The hill country is not enough for us: and all the Canaanites who dwell in the land of the valley have chariots of iron, both they who are in Beth Shean and its towns, and they who are in the valley of Jezreel. ^16

[[people/Joshua|Joshua]] spoke to the house of [[people/Joseph|Joseph]], even to Ephraim and to Manasseh, saying, You are a great people, and have great power; you shall not have one lot only: ^17

but the hill country shall be yours; for though it is a forest, you shall cut it down, and the goings out of it shall be yours; for you shall drive out the Canaanites, though they have chariots of iron, and though they are strong. ^18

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