---
type: chapter
book: Psalms 
book_id: 19 
chapter: 27
verses: 14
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
## Chapter 27
<<By David.>> Yahweh is my light and my salvation. Whom shall I fear?  Yahweh is the strength of my life. Of whom shall I be afraid? ^1

When evil-doers came at me to eat up my flesh, even my adversaries and my foes, they stumbled and fell. ^2

Though an army should encamp against me, my heart shall not fear. Though war should rise against me, even then I will be confident. ^3

One thing I have asked of Yahweh, that I will seek after, that I may dwell in the house of Yahweh all the days of my life, to see Yahweh's beauty, and to inquire in his temple. ^4

For in the day of trouble he will keep me secretly in his pavilion. In the covert of his tent he will hide me.  He will lift me up on a rock. ^5

Now my head will be lifted up above my enemies around me. I will offer sacrifices of joy in his tent.  I will sing, yes, I will sing praises to Yahweh. ^6

Hear, Yahweh, when I cry with my voice.  Have mercy also on me, and answer me. ^7

When you said, "Seek my face," my heart said to you, "I will seek your face, Yahweh." ^8

Don't hide your face from me.  Don't put your servant away in anger. You have been my help.  Don't abandon me, neither forsake me, [[people/YHVH|God of my salvation]]. ^9

When my father and my mother forsake me, then Yahweh will take me up. ^10

Teach me your way, Yahweh.  Lead me in a straight path, because of my enemies. ^11

Don't deliver me over to the desire of my adversaries, for false witnesses have risen up against me, such as breathe out cruelty. ^12

I am still confident of this:  I will see the goodness of Yahweh in the land of the living. ^13

Wait for Yahweh.  Be strong, and let your heart take courage. Yes, wait for Yahweh. ^14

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