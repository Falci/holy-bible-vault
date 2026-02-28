---
type: chapter
book: Psalms 
book_id: 19 
chapter: 92
verses: 15
---
# Psalms 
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
## Chapter 92
<<A Psalm.  A song for the Sabbath day.>> It is a good thing to give thanks to Yahweh, to sing praises to your name, Most High; ^1

to proclaim your loving kindness in the morning, and your faithfulness every night, ^2

with the ten-stringed lute, with the harp, and with the melody of the lyre. ^3

For you, Yahweh, have made me glad through your work. I will triumph in the works of your hands. ^4

How great are your works, Yahweh!  Your thoughts are very deep. ^5

A senseless man doesn't know, neither does a fool understand this: ^6

though the wicked spring up as the grass, and all the evil-doers flourish, they will be destroyed forever. ^7

But you, Yahweh, are on high forevermore. ^8

For, behold, your enemies, Yahweh, for, behold, your enemies shall perish.  All the evil-doers will be scattered. ^9

But you have exalted my horn like that of the wild ox. I am anointed with fresh oil. ^10

My eye has also seen my enemies.  My ears have heard of the wicked enemies who rise up against me. ^11

The righteous shall flourish like the palm tree. He will grow like a cedar in Lebanon. ^12

They are planted in Yahweh's house.  They will flourish in our [[people/YHVH|God]]'s courts. ^13

They will still bring forth fruit in old age.  They will be full of sap and green, ^14

to show that Yahweh is upright.  He is my rock, and there is no unrighteousness in him. ^15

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