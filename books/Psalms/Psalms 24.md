---
type: chapter
book: Psalms 
book_id: 19 
chapter: 24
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
## Chapter 24
<<A Psalm by David.>> The earth is Yahweh's, with its fullness; the world, and those who dwell therein. ^1

For he has founded it on the seas, and established it on the floods. ^2

Who may ascend to Yahweh's hill?  Who may stand in his holy place? ^3

He who has clean hands and a pure heart; who has not lifted up his soul to falsehood, and has not sworn deceitfully. ^4

He shall receive a blessing from Yahweh, righteousness from the God of his salvation. ^5

This is the generation of those who seek Him, who seek your face-- even [[people/Jacob|Jacob]].  Selah. ^6

Lift up your heads, you gates!  Be lifted up, you everlasting doors, and the [[people/YHVH|King of glory]] will come in. ^7

Who is the [[people/YHVH|King of glory]]?  Yahweh strong and mighty, Yahweh mighty in battle. ^8

Lift up your heads, you gates; yes, lift them up, you everlasting doors, and the [[people/YHVH|King of glory]] will come in. ^9

Who is this [[people/YHVH|King of glory]]?  Yahweh of Armies is the King of glory!  Selah. ^10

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