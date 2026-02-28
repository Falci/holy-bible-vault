---
type: chapter
book: Psalms 
book_id: 19 
chapter: 30
verses: 12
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
## Chapter 30
<<A Psalm.  A Song for the Dedication of the Temple. By David.>> I will extol you, Yahweh, for you have raised me up, and have not made my foes to rejoice over me. ^1

Yahweh my God, I cried to you, and you have healed me. ^2

Yahweh, you have brought up my soul from Sheol. You have kept me alive, that I should not go down to the pit. ^3

Sing praise to Yahweh, you saints of his.  Give thanks to his holy name. ^4

For his anger is but for a moment.  His favor is for a lifetime. Weeping may stay for the night, but joy comes in the morning. ^5

As for me, I said in my prosperity, "I shall never be moved." ^6

You, Yahweh, when you favored me, made my mountain stand strong; but when you hid your face, I was troubled. ^7

I cried to you, Yahweh.  To Yahweh I made supplication: ^8

"What profit is there in my destruction, if I go down to the pit? Shall the dust praise you?  Shall it declare your truth? ^9

Hear, Yahweh, and have mercy on me.  Yahweh, be my helper." ^10

You have turned my mourning into dancing for me. You have removed my sackcloth, and clothed me with gladness, ^11

To the end that my heart may sing praise to you, and not be silent. Yahweh my God, I will give thanks to you forever! ^12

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