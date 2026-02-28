---
type: chapter
book: Job 
book_id: 18 
chapter: 8
verses: 22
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
## Chapter 8
Then [[people/Bildad|Bildad]] the Shuhite answered, ^1

"How long will you speak these things?  Shall the words of your mouth be a mighty wind? ^2

Does [[people/YHVH|God]] pervert justice?  Or does the [[people/YHVH|Almighty]] pervert righteousness? ^3

If your children have sinned against him, He has delivered them into the hand of their disobedience. ^4

If you want to seek [[people/YHVH|God]] diligently, make your supplication to the [[people/YHVH|Almighty]]. ^5

If you were pure and upright, surely now he would awaken for you, and make the habitation of your righteousness prosperous. ^6

Though your beginning was small, yet your latter end would greatly increase. ^7

"Please inquire of past generations.  Find out about the learning of their fathers. ^8

(For we are but of yesterday, and know nothing, because our days on earth are a shadow.) ^9

Shall they not teach you, tell you, and utter words out of their heart? ^10

"Can the papyrus grow up without mire?  Can the rushes grow without water? ^11

While it is yet in its greenness, not cut down, it withers before any other reed. ^12

So are the paths of all who forget [[people/YHVH|God]].  The hope of the godless man shall perish, ^13

Whose confidence shall break apart, Whose trust is a spider's web. ^14

He shall lean on his house, but it shall not stand. He shall cling to it, but it shall not endure. ^15

He is green before the sun.  His shoots go forth over his garden. ^16

His roots are wrapped around the rock pile.  He sees the place of stones. ^17

If he is destroyed from his place, then it shall deny him, saying, 'I have not seen you.' ^18

Behold, this is the joy of his way:  out of the earth, others shall spring. ^19

"Behold, [[people/YHVH|God]] will not cast away a blameless man, neither will he uphold the evil-doers. ^20

He will still fill your mouth with laughter, your lips with shouting. ^21

Those who hate you shall be clothed with shame. The tent of the wicked shall be no more." ^22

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