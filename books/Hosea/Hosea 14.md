---
type: chapter
book: Hosea 
book_id: 28 
chapter: 14
verses: 9
---
# Hosea 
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
## Chapter 14
Israel, return to Yahweh your God; for you have fallen because of your sin. ^1

Take words with you, and return to Yahweh.  Tell him, "Forgive all our sins, and accept that which is good: so we offer our lips like bulls. ^2

Assyria can't save us.  We won't ride on horses; neither will we say any more to the work of our hands, 'Our gods!' for in you the fatherless finds mercy." ^3

"I will heal their waywardness.  I will love them freely; for my anger is turned away from him. ^4

I will be like the dew to Israel.  He will blossom like the lily, and send down his roots like Lebanon. ^5

His branches will spread, and his beauty will be like the olive tree, and his fragrance like Lebanon. ^6

Men will dwell in his shade.  They will revive like the grain, and blossom like the vine.  Their fragrance will be like the wine of Lebanon. ^7

Ephraim, what have I to do any more with idols?  I answer, and will take care of him.  I am like a green fir tree; from me your fruit is found." ^8

Who is wise, that he may understand these things? Who is prudent, that he may know them?  For the ways of Yahweh are right, and the righteous walk in them; But the rebellious stumble in them. ^9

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