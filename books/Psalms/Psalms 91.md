---
type: chapter
book: Psalms 
book_id: 19 
chapter: 91
verses: 16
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
## Chapter 91
He who dwells in the secret place of [[people/YHVH|the Most High]] will rest in the shadow of the [[people/YHVH|Almighty]]. ^1

I will say of Yahweh, "He is my refuge and my fortress; my [[people/YHVH|God]], in whom I trust." ^2

For he will deliver you from the snare of the fowler, and from the deadly pestilence. ^3

He will cover you with his feathers.  Under his wings you will take refuge.  His faithfulness is your shield and rampart. ^4

You shall not be afraid of the terror by night, nor of the arrow that flies by day; ^5

nor of the pestilence that walks in darkness, nor of the destruction that wastes at noonday. ^6

A thousand may fall at your side, and ten thousand at your right hand; but it will not come near you. ^7

You will only look with your eyes, and see the recompense of the wicked. ^8

Because you have made Yahweh your refuge, and [[people/YHVH|the Most High]] your dwelling place, ^9

no evil shall happen to you, neither shall any plague come near your dwelling. ^10

For he will give his angels charge over you, to guard you in all your ways. ^11

They will bear you up in their hands, so that you won't dash your foot against a stone. ^12

You will tread on the lion and cobra.  You will trample the young lion and the serpent underfoot. ^13

"Because he has set his love on me, therefore I will deliver him. I will set him on high, because he has known my name. ^14

He will call on me, and I will answer him.  I will be with him in trouble.  I will deliver him, and honor him. ^15

I will satisfy him with long life, and show him my salvation." ^16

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