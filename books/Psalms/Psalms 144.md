---
type: chapter
book: Psalms 
book_id: 19 
chapter: 144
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
## Chapter 144
<<By David.>> Blessed be Yahweh, my rock, who teaches my hands to war, and my fingers to battle: ^1

my loving kindness, my fortress, my high tower, my deliverer, my shield, and he in whom I take refuge; who subdues my people under me. ^2

Yahweh, what is man, that you care for him?  Or the son of man, that you think of him? ^3

Man is like a breath.  His days are like a shadow that passes away. ^4

Part your heavens, Yahweh, and come down.  Touch the mountains, and they will smoke. ^5

Throw out lightning, and scatter them.  Send out your arrows, and rout them. ^6

Stretch out your hand from above, rescue me, and deliver me out of great waters, out of the hands of foreigners; ^7

whose mouths speak deceit, Whose right hand is a right hand of falsehood. ^8

I will sing a new song to you, [[people/YHVH|God]].  On a ten-stringed lyre, I will sing praises to you. ^9

You are he who gives salvation to kings, who rescues [[people/David|David]], his servant, from the deadly sword. ^10

Rescue me, and deliver me out of the hands of foreigners, whose mouths speak deceit, whose right hand is a right hand of falsehood. ^11

Then our sons will be like well-nurtured plants, our daughters like pillars carved to adorn a palace. ^12

Our barns are full, filled with all kinds of provision. Our sheep bring forth thousands and ten thousands in our fields. ^13

Our oxen will pull heavy loads.  There is no breaking in, and no going away, and no outcry in our streets. ^14

Happy are the people who are in such a situation. Happy are the people whose [[people/YHVH|God]] is Yahweh.  {} ^15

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