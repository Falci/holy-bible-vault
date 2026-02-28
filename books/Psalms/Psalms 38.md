---
type: chapter
book: Psalms 
book_id: 19 
chapter: 38
verses: 22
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
## Chapter 38
<<A Psalm by David, for a memorial.>> Yahweh, don't rebuke me in your wrath, neither chasten me in your hot displeasure. ^1

For your arrows have pierced me, your hand presses hard on me. ^2

There is no soundness in my flesh because of your indignation, neither is there any health in my bones because of my sin. ^3

For my iniquities have gone over my head.  As a heavy burden, they are too heavy for me. ^4

My wounds are loathsome and corrupt, because of my foolishness. ^5

I am pained and bowed down greatly.  I go mourning all day long. ^6

For my waist is filled with burning.  There is no soundness in my flesh. ^7

I am faint and severely bruised.  I have groaned by reason of the anguish of my heart. ^8

[[people/YHVH|Lord]], all my desire is before you.  My groaning is not hidden from you. ^9

My heart throbs.  My strength fails me.  As for the light of my eyes, it has also left me. ^10

My lovers and my friends stand aloof from my plague. My kinsmen stand far away. ^11

They also who seek after my life lay snares.  Those who seek my hurt speak mischievous things, and meditate deceits all day long. ^12

But I, as a deaf man, don't hear.  I am as a mute man who doesn't open his mouth. ^13

Yes, I am as a man who doesn't hear, in whose mouth are no reproofs. ^14

For in you, Yahweh, do I hope.  You will answer, Lord my God. ^15

For I said, "Don't let them gloat over me, or exalt themselves over me when my foot slips." ^16

For I am ready to fall.  My pain is continually before me. ^17

For I will declare my iniquity.  I will be sorry for my sin. ^18

But my enemies are vigorous and many.  Those who hate me without reason are numerous. ^19

They who also render evil for good are adversaries to me, because I follow what is good. ^20

Don't forsake me, Yahweh.  My [[people/YHVH|God]], don't be far from me. ^21

Hurry to help me, [[people/YHVH|Lord]], my salvation. ^22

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