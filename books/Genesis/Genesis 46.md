---
type: chapter
book: Genesis 
book_id: 1 
chapter: 46
verses: 34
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
## Chapter 46
[[people/Jacob|Israel]] traveled with all that he had, and came to Beersheba, and offered sacrifices to the [[people/YHVH|God]] of his father, [[people/Isaac|Isaac]]. ^1

[[people/YHVH|God]] spoke to [[people/Jacob|Israel]] in the visions of the night, and said, "[[people/Jacob|Jacob]], Jacob!"  He said, "Here I am." ^2

He said, "I am [[people/YHVH|God]], the [[people/YHVH|God]] of your father.  Don't be afraid to go down into Egypt, for there I will make of you a great nation. ^3

I will go down with you into Egypt.  I will also surely bring you up again.  [[people/Joseph|Joseph]] will close your eyes." ^4

[[people/Jacob|Jacob]] rose up from Beersheba, and the sons of [[people/Jacob|Israel]] carried Jacob, their father, their little ones, and their wives, in the wagons which [[people/Pharaoh_2|Pharaoh]] had sent to carry him. ^5

They took their livestock, and their goods, which they had gotten in the land of Canaan, and came into Egypt--[[people/Jacob|Jacob]], and all his seed with him, ^6

his sons, and his sons' sons with him, his daughters, and his sons' daughters, and he brought all his seed with him into Egypt. ^7

These are the names of the children of [[people/Jacob|Israel]], who came into Egypt, [[people/Jacob|Jacob]] and his sons:  [[people/Reuben|Reuben]], Jacob's firstborn. ^8

The sons of [[people/Reuben|Reuben]]:  [[people/Hanoch_2|Hanoch]], [[people/Pallu|Pallu]], [[people/Hezron|Hezron]], and [[people/Carmi|Carmi]]. ^9

The sons of [[people/Simeon|Simeon]]:  [[people/Jemuel|Jemuel]], [[people/Jamin|Jamin]], [[people/Ohad|Ohad]], [[people/Jachin|Jachin]], [[people/Zohar_2|Zohar]], and [[people/Shaul_2|Shaul]] the son of a Canaanite woman. ^10

The sons of [[people/Levi|Levi]]:  [[people/Gershon|Gershon]], [[people/Kohath|Kohath]], and [[people/Merari|Merari]]. ^11

The sons of [[people/Judah|Judah]]:  [[people/Er|Er]], [[people/Onan|Onan]], [[people/Shelah_2|Shelah]], [[people/Perez|Perez]], and [[people/Zerah_3|Zerah]]; but Er and Onan died in the land of Canaan.  The sons of Perez were [[people/Hezron_2|Hezron]] and [[people/Hamul|Hamul]]. ^12

The sons of [[people/Issachar|Issachar]]:  [[people/Tola|Tola]], Puvah, [[people/Iob|Iob]], and [[people/Shimron|Shimron]]. ^13

The sons of [[people/Zebulun|Zebulun]]:  [[people/Sered|Sered]], [[people/Elon_2|Elon]], and [[people/Jahleel|Jahleel]]. ^14

These are the sons of [[people/Leah|Leah]], whom she bore to [[people/Jacob|Jacob]] in Paddan Aram, with his daughter [[people/Dinah|Dinah]].  All the souls of his sons and his daughters were thirty-three. ^15

The sons of [[people/Gad|Gad]]:  [[people/Ziphion|Ziphion]], [[people/Haggi|Haggi]], [[people/Shuni|Shuni]], [[people/Ezbon|Ezbon]], [[people/Eri|Eri]], [[people/Arodi|Arodi]], and [[people/Areli|Areli]]. ^16

The sons of [[people/Asher|Asher]]:  [[people/Imnah|Imnah]], [[people/Ishvah|Ishvah]], [[people/Ishvi|Ishvi]], [[people/Beriah|Beriah]], and [[people/Serah|Serah]] their sister.  The sons of Beriah:  [[people/Heber|Heber]] and [[people/Malchiel|Malchiel]]. ^17

These are the sons of [[people/Zilpah|Zilpah]], whom [[people/Laban|Laban]] gave to [[people/Leah|Leah]], his daughter, and these she bore to [[people/Jacob|Jacob]], even sixteen souls. ^18

The sons of [[people/Rachel|Rachel]], [[people/Jacob|Jacob]]'s wife:  [[people/Joseph|Joseph]] and [[people/Benjamin|Benjamin]]. ^19

To [[people/Joseph|Joseph]] in the land of Egypt were born [[people/Manasseh|Manasseh]] and [[people/Ephraim|Ephraim]], whom [[people/Asenath|Asenath]], the daughter of [[people/Potiphera|Potiphera]], [[people/Potiphera|priest of On]], bore to him. ^20

The sons of [[people/Benjamin|Benjamin]]:  [[people/Bela_2|Bela]], [[people/Becher|Becher]], [[people/Ashbel|Ashbel]], [[people/Gera|Gera]], [[people/Naaman|Naaman]], [[people/Ehi|Ehi]], [[people/Rosh|Rosh]], [[people/Muppim|Muppim]], [[people/Huppim|Huppim]], and [[people/Ard|Ard]]. ^21

These are the sons of [[people/Rachel|Rachel]], who were born to [[people/Jacob|Jacob]]: all the souls were fourteen. ^22

The son of [[people/Dan|Dan]]:  [[people/Hushim|Hushim]]. ^23

The sons of [[people/Naphtali|Naphtali]]:  [[people/Jahzeel|Jahzeel]], [[people/Guni|Guni]], [[people/Jezer|Jezer]], and [[people/Shillem|Shillem]]. ^24

These are the sons of [[people/Bilhah|Bilhah]], whom [[people/Laban|Laban]] gave to [[people/Rachel|Rachel]], his daughter, and these she bore to [[people/Jacob|Jacob]]:  all the souls were seven. ^25

All the souls who came with [[people/Jacob|Jacob]] into Egypt, who were his direct descendants, besides Jacob's sons' wives, all the souls were sixty-six. ^26

The sons of [[people/Joseph|Joseph]], who were born to him in Egypt, were two souls. All the souls of the house of [[people/Jacob|Jacob]], who came into Egypt, were seventy. ^27

He sent [[people/Judah|Judah]] before him to [[people/Joseph|Joseph]], to show the way before him to Goshen, and they came into the land of Goshen. ^28

[[people/Joseph|Joseph]] made ready his chariot, and went up to meet Israel, his father, in Goshen.  He presented himself to him, and fell on his neck, and wept on his neck a good while. ^29

[[people/Jacob|Israel]] said to [[people/Joseph|Joseph]], "Now let me die, since I have seen your face, that you are still alive." ^30

[[people/Joseph|Joseph]] said to his brothers, and to his father's house, "I will go up, and speak with [[people/Pharaoh_2|Pharaoh]], and will tell him, 'My brothers, and my father's house, who were in the land of Canaan, have come to me. ^31

These men are shepherds, for they have been keepers of livestock, and they have brought their flocks, and their herds, and all that they have.' ^32

It will happen, when [[people/Pharaoh_2|Pharaoh]] summons you, and will say, 'What is your occupation?' ^33

that you shall say, 'Your servants have been keepers of livestock from our youth even until now, both we, and our fathers:' that you may dwell in the land of Goshen; for every shepherd is an abomination to the Egyptians." ^34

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