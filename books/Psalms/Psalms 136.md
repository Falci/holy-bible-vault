---
type: chapter
book: Psalms 
book_id: 19 
chapter: 136
verses: 26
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
## Chapter 136
Give thanks to Yahweh, for he is good; for his loving kindness endures forever. ^1

Give thanks to the [[people/YHVH|God of gods]]; for his loving kindness endures forever. ^2

Give thanks to the [[people/YHVH|Lord of lords]]; for his loving kindness endures forever: ^3

To him who alone does great wonders; for his loving kindness endures forever: ^4

To him who by understanding made the heavens; for his loving kindness endures forever: ^5

To him who spread out the earth above the waters; for his loving kindness endures forever: ^6

To him who made the great lights; for his loving kindness endures forever: ^7

The sun to rule by day; for his loving kindness endures forever; ^8

The moon and stars to rule by night; for his loving kindness endures forever: ^9

To him who struck down the Egyptian firstborn; for his loving kindness endures forever; ^10

And brought out Israel from among them; for his loving kindness endures forever; ^11

With a strong hand, and with an outstretched arm; for his loving kindness endures forever: ^12

To him who divided the Red Sea{or, Sea of Reeds} apart; for his loving kindness endures forever; ^13

And made Israel to pass through the midst of it; for his loving kindness endures forever; ^14

But overthrew [[people/Pharaoh_4|Pharaoh]] and his army in the Red Sea{or, Sea of Reeds}; for his loving kindness endures forever: ^15

To him who led his people through the wilderness; for his loving kindness endures forever: ^16

To him who struck great kings; for his loving kindness endures forever; ^17

And killed mighty kings; for his loving kindness endures forever: ^18

[[people/Sihon|Sihon]] king of the Amorites; for his loving kindness endures forever; ^19

[[people/Og|Og]] king of Bashan; for his loving kindness endures forever; ^20

And gave their land as an inheritance; for his loving kindness endures forever; ^21

Even a heritage to [[people/Jacob|Israel]] his servant; for his loving kindness endures forever: ^22

Who remembered us in our low estate; for his loving kindness endures forever; ^23

And has delivered us from our adversaries; for his loving kindness endures forever: ^24

Who gives food to every creature; for his loving kindness endures forever. ^25

Oh give thanks to the [[people/YHVH|God of heaven]]; for his loving kindness endures forever. ^26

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