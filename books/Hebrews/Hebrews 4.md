---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 4
verses: 16
---
# Hebrews 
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
## Chapter 4
Let us fear therefore, lest perhaps anyone of you should seem to have come short of a promise of entering into his rest. ^1

For indeed we have had good news preached to us, even as they also did, but the word they heard didn't profit them, because it wasn't mixed with faith by those who heard. ^2

For we who have believed do enter into that rest, even as he has said, "As I swore in my wrath, they will not enter into my rest;"{Psalm 95:11} although the works were finished from the foundation of the world. ^3

For he has said this somewhere about the seventh day, "[[people/YHVH|God]] rested on the seventh day from all his works;"{Genesis 2:2} ^4

and in this place again, "They will not enter into my rest."{Psalm 95:11} ^5

Seeing therefore it remains that some should enter therein, and they to whom the good news was before preached failed to enter in because of disobedience, ^6

he again defines a certain day, today, saying through [[people/David|David]] so long a time afterward (just as has been said), "Today if you will hear his voice, don't harden your hearts."{Psalm 95:7-8} ^7

For if [[people/Joshua|Joshua]] had given them rest, he would not have spoken afterward of another day. ^8

There remains therefore a Sabbath rest for the people of [[people/YHVH|God]]. ^9

For he who has entered into his rest has himself also rested from his works, as [[people/YHVH|God]] did from his. ^10

Let us therefore give diligence to enter into that rest, lest anyone fall after the same example of disobedience. ^11

For the word of [[people/YHVH|God]] is living, and active, and sharper than any two-edged sword, and piercing even to the dividing of soul and spirit, of both joints and marrow, and is able to discern the thoughts and intentions of the heart. ^12

There is no creature that is hidden from his sight, but all things are naked and laid open before the eyes of him with whom we have to do. ^13

Having then a great high priest, who has passed through the heavens, [[people/YHVH|Jesus]], the [[people/YHVH|Son of God]], let us hold tightly to our confession. ^14

For we don't have a high priest who can't be touched with the feeling of our infirmities, but one who has been in all points tempted like we are, yet without sin. ^15

Let us therefore draw near with boldness to the throne of grace, that we may receive mercy, and may find grace for help in time of need. ^16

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