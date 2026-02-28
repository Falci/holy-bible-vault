---
type: chapter
book: Genesis 
book_id: 1 
chapter: 10
verses: 32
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
## Chapter 10
Now this is the history of the generations of the sons of [[people/Noah|Noah]] and of [[people/Shem|Shem]], [[people/Ham|Ham]], and [[people/Japheth|Japheth]].  Sons were born to them after the flood. ^1

The sons of [[people/Japheth|Japheth]]:  [[people/Gomer|Gomer]], [[people/Magog|Magog]], [[people/Madai|Madai]], [[people/Javan|Javan]], [[people/Tubal|Tubal]], [[people/Meshech|Meshech]], and [[people/Tiras|Tiras]]. ^2

The sons of [[people/Gomer|Gomer]]:  [[people/Ashkenaz|Ashkenaz]], [[people/Riphath|Riphath]], and [[people/Togarmah|Togarmah]]. ^3

The sons of [[people/Javan|Javan]]:  [[people/Elishah|Elishah]], [[people/Tarshish|Tarshish]], [[people/Kittim|Kittim]], and [[people/Dodanim|Dodanim]]. ^4

Of these were the islands of the nations divided in their lands, everyone after his language, after their families, in their nations. ^5

The sons of [[people/Ham|Ham]]:  [[people/Cush|Cush]], [[people/Mizraim|Mizraim]], [[people/Put|Put]], and [[people/Canaan|Canaan]]. ^6

The sons of [[people/Cush|Cush]]:  [[people/Seba|Seba]], [[people/Havilah|Havilah]], [[people/Sabtah|Sabtah]], [[people/Raamah|Raamah]], and [[people/Sabteca|Sabteca]]. The sons of Raamah:  [[people/Sheba|Sheba]] and [[people/Dedan|Dedan]]. ^7

[[people/Cush|Cush]] became the father of [[people/Nimrod|Nimrod]].  He began to be a mighty one in the earth. ^8

He was a mighty hunter before Yahweh.  Therefore it is said, "Like [[people/Nimrod|Nimrod]], a mighty hunter before Yahweh." ^9

The beginning of his kingdom was Babel, Erech, Accad, and Calneh, in the land of Shinar. ^10

Out of that land he went forth into Assyria, and built Nineveh, Rehoboth Ir, Calah, ^11

and Resen between Nineveh and Calah (the same is the great city). ^12

[[people/Mizraim|Mizraim]] became the father of Ludim, Anamim, Lehabim, Naphtuhim, ^13

Pathrusim, Casluhim (which the Philistines descended from), and Caphtorim. ^14

[[people/Canaan|Canaan]] became the father of [[people/Sidon|Sidon]] (his firstborn), [[people/Heth|Heth]], ^15

the Jebusite, the Amorite, the Girgashite, ^16

the Hivite, the Arkite, the Sinite, ^17

the Arvadite, the Zemarite, and the Hamathite. Afterward the families of the Canaanites were spread abroad. ^18

The border of the Canaanites was from Sidon, as you go toward Gerar, to Gaza; as you go toward Sodom, Gomorrah, Admah, and Zeboiim, to Lasha. ^19

These are the sons of [[people/Ham|Ham]], after their families, after their languages, in their lands, in their nations. ^20

To [[people/Shem|Shem]], the father of all the children of [[people/Eber|Eber]], the elder brother of [[people/Japheth|Japheth]], to him also were children born. ^21

The sons of [[people/Shem|Shem]]:  [[people/Elam|Elam]], [[people/Asshur|Asshur]], [[people/Arpachshad|Arpachshad]], [[people/Lud_2|Lud]], and [[people/Aram|Aram]]. ^22

The sons of [[people/Aram|Aram]]:  [[people/Uz|Uz]], [[people/Hul|Hul]], [[people/Gether|Gether]], and [[people/Mash|Mash]]. ^23

[[people/Arpachshad|Arpachshad]] became the father of [[people/Shelah|Shelah]].  Shelah became the father of [[people/Eber|Eber]]. ^24

To [[people/Eber|Eber]] were born two sons.  The name of the one was [[people/Peleg|Peleg]], for in his days the earth was divided.  His brother's name was [[people/Joktan|Joktan]]. ^25

[[people/Joktan|Joktan]] became the father of [[people/Almodad|Almodad]], [[people/Sheleph|Sheleph]], [[people/Hazarmaveth|Hazarmaveth]], [[people/Jerah|Jerah]], ^26

[[people/Hadoram|Hadoram]], [[people/Uzal|Uzal]], [[people/Diklah|Diklah]], ^27

[[people/Obal|Obal]], [[people/Abimael|Abimael]], [[people/Sheba_2|Sheba]], ^28

[[people/Ophir|Ophir]], [[people/Havilah_2|Havilah]], and [[people/Jobab|Jobab]].  All these were the sons of [[people/Joktan|Joktan]]. ^29

Their dwelling was from Mesha, as you go toward Sephar, the mountain of the east. ^30

These are the sons of [[people/Shem|Shem]], after their families, after their languages, in their lands, after their nations. ^31

These are the families of the sons of [[people/Noah|Noah]], after their generations, in their nations.  Of these were the nations divided in the earth after the flood. ^32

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