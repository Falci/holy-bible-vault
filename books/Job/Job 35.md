---
type: chapter
book: Job 
book_id: 18 
chapter: 35
verses: 16
---
# Job 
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
## Chapter 35
Moreover [[people/Elihu_5|Elihu]] answered, ^1

"Do you think this to be your right, or do you say, 'My righteousness is more than [[people/YHVH|God]]'s,' ^2

That you ask, 'What advantage will it be to you? What profit shall I have, more than if I had sinned?' ^3

I will answer you, and your companions with you. ^4

Look to the heavens, and see.  See the skies, which are higher than you. ^5

If you have sinned, what effect do you have against him? If your transgressions are multiplied, what do you do to him? ^6

If you are righteous, what do you give him?  Or what does he receive from your hand? ^7

Your wickedness may hurt a man as you are, and your righteousness may profit a son of man. ^8

"By reason of the multitude of oppressions they cry out. They cry for help by reason of the arm of the mighty. ^9

But none says, 'Where is [[people/YHVH|God]] my [[people/YHVH|Maker]], who gives songs in the night, ^10

who teaches us more than the animals of the earth, and makes us wiser than the birds of the sky?' ^11

There they cry, but none gives answer, because of the pride of evil men. ^12

Surely [[people/YHVH|God]] will not hear an empty cry, neither will the [[people/YHVH|Almighty]] regard it. ^13

How much less when you say you don't see him.  The cause is before him, and you wait for him! ^14

But now, because he has not visited in his anger, neither does he greatly regard arrogance. ^15

Therefore [[people/Job|Job]] opens his mouth with empty talk, and he multiplies words without knowledge." ^16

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