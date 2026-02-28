---
type: chapter
book: Psalms 
book_id: 19 
chapter: 135
verses: 21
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
## Chapter 135
Praise Yah!  Praise the name of Yahweh!  Praise him, you servants of Yahweh, ^1

you who stand in the house of Yahweh, in the courts of our [[people/YHVH|God]]'s house. ^2

Praise Yah, for Yahweh is good.  Sing praises to his name, for that is pleasant. ^3

For Yah has chosen Jacob for himself; Israel for his own possession. ^4

For I know that Yahweh is great, that our [[people/YHVH|Lord]] is above all gods. ^5

Whatever Yahweh pleased, that he has done, in heaven and in earth, in the seas and in all deeps; ^6

who causes the clouds to rise from the ends of the earth; who makes lightnings with the rain; who brings forth the wind out of his treasuries; ^7

Who struck the firstborn of Egypt, both of man and animal; ^8

Who sent signs and wonders into the midst of you, Egypt, on [[people/Pharaoh_4|Pharaoh]], and on all his servants; ^9

who struck many nations, and killed mighty kings, ^10

[[people/Sihon|Sihon]] king of the Amorites, [[people/Og|Og]] king of Bashan, and all the kingdoms of Canaan, ^11

and gave their land for a heritage, a heritage to Israel, his people. ^12

Your name, Yahweh, endures forever; your renown, Yahweh, throughout all generations. ^13

For Yahweh will judge his people, and have compassion on his servants. ^14

The idols of the nations are silver and gold, the work of men's hands. ^15

They have mouths, but they can't speak.  They have eyes, but they can't see. ^16

They have ears, but they can't hear; neither is there any breath in their mouths. ^17

Those who make them will be like them; yes, everyone who trusts in them. ^18

House of [[people/Jacob|Israel]], praise Yahweh!  House of [[people/Aaron|Aaron]], praise Yahweh! ^19

House of [[people/Levi|Levi]], praise Yahweh!  You who fear Yahweh, praise Yahweh! ^20

Blessed be Yahweh from Zion, Who dwells at Jerusalem. Praise Yah! ^21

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