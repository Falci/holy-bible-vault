---
type: chapter
book: Job 
book_id: 18 
chapter: 42
verses: 17
---
# Job 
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
## Chapter 42
Then [[people/Job|Job]] answered Yahweh, ^1

"I know that you can do all things, and that no purpose of yours can be restrained. ^2

You asked, 'Who is this who hides counsel without knowledge?' therefore I have uttered that which I did not understand, things too wonderful for me, which I didn't know. ^3

You said, 'Listen, now, and I will speak; I will question you, and you will answer me.' ^4

I had heard of you by the hearing of the ear, but now my eye sees you. ^5

Therefore I abhor myself, and repent in dust and ashes." ^6

It was so, that after Yahweh had spoken these words to [[people/Job|Job]], Yahweh said to [[people/Eliphaz_2|Eliphaz]] the Temanite, "My wrath is kindled against you, and against your two friends; for you have not spoken of me the thing that is right, as my servant Job has. ^7

Now therefore, take to yourselves seven bulls and seven rams, and go to my servant [[people/Job|Job]], and offer up for yourselves a burnt offering; and my servant Job shall pray for you, for I will accept him, that I not deal with you according to your folly. For you have not spoken of me the thing that is right, as my servant Job has." ^8

So [[people/Eliphaz_2|Eliphaz]] the Temanite and [[people/Bildad|Bildad]] the Shuhite and [[people/Zophar|Zophar]] the Naamathite went, and did what Yahweh commanded them, and Yahweh accepted [[people/Job|Job]]. ^9

Yahweh turned the captivity of [[people/Job|Job]], when he prayed for his friends. Yahweh gave Job twice as much as he had before. ^10

Then came there to him all his brothers, and all his sisters, and all those who had been of his acquaintance before, and ate bread with him in his house.  They comforted him, and consoled him concerning all the evil that Yahweh had brought on him. Everyone also gave him a piece of money,{literally, kesitah, a unit of money, probably silver} and everyone a ring of gold. ^11

So Yahweh blessed the latter end of [[people/Job|Job]] more than his beginning. He had fourteen thousand sheep, six thousand camels, one thousand yoke of oxen, and a thousand female donkeys. ^12

He had also seven sons and three daughters. ^13

He called the name of the first, [[people/Jemimah|Jemimah]]; and the name of the second, [[people/Keziah|Keziah]]; and the name of the third, Keren Happuch. ^14

In all the land were no women found so beautiful as the daughters of [[people/Job|Job]].  Their father gave them an inheritance among their brothers. ^15

After this [[people/Job|Job]] lived one hundred forty years, and saw his sons, and his sons' sons, to four generations. ^16

So [[people/Job|Job]] died, being old and full of days. ^17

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