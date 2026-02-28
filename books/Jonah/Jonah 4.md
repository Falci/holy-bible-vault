---
type: chapter
book: Jonah 
book_id: 32 
chapter: 4
verses: 11
---
# Jonah 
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
But it displeased [[people/Jonah|Jonah]] exceedingly, and he was angry. ^1

He prayed to Yahweh, and said, "Please, Yahweh, wasn't this what I said when I was still in my own country?  Therefore I hurried to flee to Tarshish, for I knew that you are a gracious [[people/YHVH|God]], and merciful, slow to anger, and abundant in loving kindness, and you relent of doing harm. ^2

Therefore now, Yahweh, take, I beg you, my life from me; for it is better for me to die than to live." ^3

Yahweh said, "Is it right for you to be angry?" ^4

Then [[people/Jonah|Jonah]] went out of the city, and sat on the east side of the city, and there made himself a booth, and sat under it in the shade, until he might see what would become of the city. ^5

Yahweh God prepared a vine, and made it to come up over [[people/Jonah|Jonah]], that it might be a shade over his head, to deliver him from his discomfort.  So Jonah was exceedingly glad because of the vine. ^6

But [[people/YHVH|God]] prepared a worm at dawn the next day, and it chewed on the vine, so that it withered. ^7

It happened, when the sun arose, that [[people/YHVH|God]] prepared a sultry east wind; and the sun beat on [[people/Jonah|Jonah]]'s head, so that he fainted, and requested for himself that he might die, and said, "It is better for me to die than to live." ^8

[[people/YHVH|God]] said to [[people/Jonah|Jonah]], "Is it right for you to be angry about the vine?" He said, "I am right to be angry, even to death." ^9

Yahweh said, "You have been concerned for the vine, for which you have not labored, neither made it grow; which came up in a night, and perished in a night. ^10

Shouldn't I be concerned for Nineveh, that great city, in which are more than one hundred twenty thousand persons who can't discern between their right hand and their left hand; and also much livestock?" ^11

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