---
type: chapter
book: Genesis 
book_id: 1 
chapter: 23
verses: 20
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
## Chapter 23
[[people/Sarai|Sarah]] lived one hundred twenty-seven years.  This was the length of Sarah's life. ^1

[[people/Sarai|Sarah]] died in Kiriath Arba (the same is Hebron), in the land of Canaan.  [[people/Abram|Abraham]] came to mourn for Sarah, and to weep for her. ^2

[[people/Abram|Abraham]] rose up from before his dead, and spoke to the children of [[people/Heth|Heth]], saying, ^3

"I am a stranger and a foreigner living with you. Give me a possession of a burying-place with you, that I may bury my dead out of my sight." ^4

The children of [[people/Heth|Heth]] answered [[people/Abram|Abraham]], saying to him, ^5

"Hear us, my lord.  You are a prince of God among us. Bury your dead in the best of our tombs.  None of us will withhold from you his tomb.  Bury your dead." ^6

[[people/Abram|Abraham]] rose up, and bowed himself to the people of the land, even to the children of [[people/Heth|Heth]]. ^7

He talked with them, saying, "If it be your mind that I should bury my dead out of my sight, hear me, and entreat for me to [[people/Ephron|Ephron]] the son of [[people/Zohar|Zohar]], ^8

that he may give me the cave of Machpelah, which he has, which is in the end of his field.  For the full price let him give it to me among you for a possession of a burying-place." ^9

Now [[people/Ephron|Ephron]] was sitting in the middle of the children of [[people/Heth|Heth]]. Ephron the Hittite answered [[people/Abram|Abraham]] in the hearing of the children of Heth, even of all who went in at the gate of his city, saying, ^10

"No, my lord, hear me.  I give you the field, and I give you the cave that is in it.  In the presence of the children of my people I give it to you.  Bury your dead." ^11

[[people/Abram|Abraham]] bowed himself down before the people of the land. ^12

He spoke to [[people/Ephron|Ephron]] in the audience of the people of the land, saying, "But if you will, please hear me. I will give the price of the field.  Take it from me, and I will bury my dead there." ^13

[[people/Ephron|Ephron]] answered [[people/Abram|Abraham]], saying to him, ^14

"My lord, listen to me.  What is a piece of land worth four hundred shekels of silver between me and you? Therefore bury your dead." ^15

[[people/Abram|Abraham]] listened to [[people/Ephron|Ephron]].  Abraham weighed to Ephron the silver which he had named in the audience of the children of [[people/Heth|Heth]], four hundred shekels of silver, according to the current merchants' standard. ^16

So the field of [[people/Ephron|Ephron]], which was in Machpelah, which was before Mamre, the field, the cave which was in it, and all the trees that were in the field, that were in all of its borders, were deeded ^17

to [[people/Abram|Abraham]] for a possession in the presence of the children of [[people/Heth|Heth]], before all who went in at the gate of his city. ^18

After this, [[people/Abram|Abraham]] buried [[people/Sarai|Sarah]] his wife in the cave of the field of Machpelah before Mamre (that is, Hebron), in the land of Canaan. ^19

The field, and the cave that is in it, were deeded to [[people/Abram|Abraham]] for a possession of a burying place by the children of [[people/Heth|Heth]]. ^20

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