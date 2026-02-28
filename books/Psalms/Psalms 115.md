---
type: chapter
book: Psalms 
book_id: 19 
chapter: 115
verses: 18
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
## Chapter 115
Not to us, Yahweh, not to us, but to your name give glory, for your loving kindness, and for your truth's sake. ^1

Why should the nations say, "Where is their [[people/YHVH|God]], now?" ^2

But our [[people/YHVH|God]] is in the heavens.  He does whatever he pleases. ^3

Their idols are silver and gold, the work of men's hands. ^4

They have mouths, but they don't speak.  They have eyes, but they don't see. ^5

They have ears, but they don't hear.  They have noses, but they don't smell. ^6

They have hands, but they don't feel.  They have feet, but they don't walk, neither do they speak through their throat. ^7

Those who make them will be like them; yes, everyone who trusts in them. ^8

Israel, trust in Yahweh!  He is their help and their shield. ^9

House of [[people/Aaron|Aaron]], trust in Yahweh!  He is their help and their shield. ^10

You who fear Yahweh, trust in Yahweh!  He is their help and their shield. ^11

Yahweh remembers us.  He will bless us.  He will bless the house of [[people/Jacob|Israel]].  He will bless the house of [[people/Aaron|Aaron]]. ^12

He will bless those who fear Yahweh, both small and great. ^13

May Yahweh increase you more and more, you and your children. ^14

Blessed are you by Yahweh, who made heaven and earth. ^15

The heavens are the heavens of Yahweh; but the earth has he given to the children of men. ^16

The dead don't praise Yah, neither any who go down into silence; ^17

But we will bless Yah, from this time forth and forevermore. Praise Yah! ^18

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