---
type: chapter
book: Psalms 
book_id: 19 
chapter: 146
verses: 10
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
## Chapter 146
Praise Yah!  Praise Yahweh, my soul. ^1

While I live, I will praise Yahweh.  I will sing praises to my [[people/YHVH|God]] as long as I exist. ^2

Don't put your trust in princes, each a son of man in whom there is no help. ^3

His spirit departs, and he returns to the earth. In that very day, his thoughts perish. ^4

Happy is he who has the [[people/YHVH|God of Jacob]] for his help, whose hope is in Yahweh, his God: ^5

who made heaven and earth, the sea, and all that is in them; who keeps truth forever; ^6

who executes justice for the oppressed; who gives food to the hungry. Yahweh frees the prisoners. ^7

Yahweh opens the eyes of the blind.  Yahweh raises up those who are bowed down.  Yahweh loves the righteous. ^8

Yahweh preserves the foreigners.  He upholds the fatherless and widow, but the way of the wicked he turns upside down. ^9

Yahweh will reign forever; your [[people/YHVH|God]], O Zion, to all generations. Praise Yah! ^10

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