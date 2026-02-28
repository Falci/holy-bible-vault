---
type: chapter
book: Psalms 
book_id: 19 
chapter: 17
verses: 15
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
## Chapter 17
<<A Prayer by David.>> Hear, Yahweh, my righteous plea; Give ear to my prayer, that doesn't go out of deceitful lips. ^1

Let my sentence come forth from your presence.  Let your eyes look on equity. ^2

You have proved my heart.  You have visited me in the night. You have tried me, and found nothing.  I have resolved that my mouth shall not disobey. ^3

As for the works of men, by the word of your lips, I have kept myself from the ways of the violent. ^4

My steps have held fast to your paths.  My feet have not slipped. ^5

I have called on you, for you will answer me, [[people/YHVH|God]].  Turn your ear to me.  Hear my speech. ^6

Show your marvelous loving kindness, you who save those who take refuge by your right hand from their enemies. ^7

Keep me as the apple of your eye.  Hide me under the shadow of your wings, ^8

from the wicked who oppress me, my deadly enemies, who surround me. ^9

They close up their callous hearts.  With their mouth they speak proudly. ^10

They have now surrounded us in our steps.  They set their eyes to cast us down to the earth. ^11

He is like a lion that is greedy of his prey, as it were a young lion lurking in secret places. ^12

Arise, Yahweh, confront him.  Cast him down.  Deliver my soul from the wicked by your sword; ^13

from men by your hand, Yahweh, from men of the world, whose portion is in this life.  You fill the belly of your cherished ones. Your sons have plenty, and they store up wealth for their children. ^14

As for me, I shall see your face in righteousness. I shall be satisfied, when I awake, with seeing your form. ^15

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