---
type: chapter
book: Psalms 
book_id: 19 
chapter: 85
verses: 13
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
## Chapter 85
<<For the Chief Musician.  A Psalm by the sons of Korah.>> Yahweh, you have been favorable to your land.  You have restored the fortunes of Jacob. ^1

You have forgiven the iniquity of your people.  You have covered all their sin.  Selah. ^2

You have taken away all your wrath.  You have turned from the fierceness of your anger. ^3

Turn us, [[people/YHVH|God of our salvation]], and cause your indignation toward us to cease. ^4

Will you be angry with us forever?  Will you draw out your anger to all generations? ^5

Won't you revive us again, that your people may rejoice in you? ^6

Show us your loving kindness, Yahweh.  Grant us your salvation. ^7

I will hear what [[people/YHVH|God]], Yahweh, will speak, for he will speak peace to his people, his saints; but let them not turn again to folly. ^8

Surely his salvation is near those who fear him, that glory may dwell in our land. ^9

Mercy and truth meet together.  Righteousness and peace have kissed each other. ^10

Truth springs out of the earth.  Righteousness has looked down from heaven. ^11

Yes, Yahweh will give that which is good.  Our land will yield its increase. ^12

Righteousness goes before him, And prepares the way for his steps. ^13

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