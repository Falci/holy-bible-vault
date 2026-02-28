---
type: chapter
book: Job 
book_id: 18 
chapter: 12
verses: 25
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
## Chapter 12
Then [[people/Job|Job]] answered, ^1

"No doubt, but you are the people, and wisdom shall die with you. ^2

But I have understanding as well as you; I am not inferior to you. Yes, who doesn't know such things as these? ^3

I am like one who is a joke to his neighbor, I, who called on [[people/YHVH|God]], and he answered.  The just, the blameless man is a joke. ^4

In the thought of him who is at ease there is contempt for misfortune.  It is ready for them whose foot slips. ^5

The tents of robbers prosper.  Those who provoke [[people/YHVH|God]] are secure, who carry their God in their hands. ^6

"But ask the animals, now, and they shall teach you; the birds of the sky, and they shall tell you. ^7

Or speak to the earth, and it shall teach you.  The fish of the sea shall declare to you. ^8

Who doesn't know that in all these, the hand of Yahweh has done this, ^9

in whose hand is the life of every living thing, and the breath of all mankind? ^10

Doesn't the ear try words, even as the palate tastes its food? ^11

With aged men is wisdom, in length of days understanding. ^12

"With God is wisdom and might.  He has counsel and understanding. ^13

Behold, he breaks down, and it can't be built again. He imprisons a man, and there can be no release. ^14

Behold, he withholds the waters, and they dry up.  Again, he sends them out, and they overturn the earth. ^15

With him is strength and wisdom.  The deceived and the deceiver are his. ^16

He leads counselors away stripped.  He makes judges fools. ^17

He loosens the bond of kings.  He binds their waist with a belt. ^18

He leads priests away stripped, and overthrows the mighty. ^19

He removes the speech of those who are trusted, and takes away the understanding of the elders. ^20

He pours contempt on princes, and loosens the belt of the strong. ^21

He uncovers deep things out of darkness, and brings out to light the shadow of death. ^22

He increases the nations, and he destroys them. He enlarges the nations, and he leads them captive. ^23

He takes away understanding from the chiefs of the people of the earth, and causes them to wander in a wilderness where there is no way. ^24

They grope in the dark without light.  He makes them stagger like a drunken man. ^25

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