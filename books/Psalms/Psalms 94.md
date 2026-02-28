---
type: chapter
book: Psalms 
book_id: 19 
chapter: 94
verses: 23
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
## Chapter 94
Yahweh, you God to whom vengeance belongs, you God to whom vengeance belongs, shine forth. ^1

Rise up, you judge of the earth.  Pay back the proud what they deserve. ^2

Yahweh, how long will the wicked, how long will the wicked triumph? ^3

They pour out arrogant words.  All the evil-doers boast. ^4

They break your people in pieces, Yahweh, and afflict your heritage. ^5

They kill the widow and the alien, and murder the fatherless. ^6

They say, "Yah will not see, neither will Jacob's God consider." ^7

Consider, you senseless among the people; you fools, when will you be wise? ^8

He who implanted the ear, won't he hear?  He who formed the eye, won't he see? ^9

He who disciplines the nations, won't he punish? He who teaches man knows. ^10

Yahweh knows the thoughts of man, that they are futile. ^11

Blessed is the man whom you discipline, Yah, and teach out of your law; ^12

that you may give him rest from the days of adversity, until the pit is dug for the wicked. ^13

For Yahweh won't reject his people, neither will he forsake his inheritance. ^14

For judgment will return to righteousness.  All the upright in heart shall follow it. ^15

Who will rise up for me against the wicked?  Who will stand up for me against the evil-doers? ^16

Unless Yahweh had been my help, my soul would have soon lived in silence. ^17

When I said, "My foot is slipping!"  Your loving kindness, Yahweh, held me up. ^18

In the multitude of my thoughts within me, your comforts delight my soul. ^19

Shall the throne of wickedness have fellowship with you, which brings about mischief by statute? ^20

They gather themselves together against the soul of the righteous, and condemn the innocent blood. ^21

But Yahweh has been my high tower, my God, the rock of my refuge. ^22

He has brought on them their own iniquity, and will cut them off in their own wickedness.  Yahweh, our God, will cut them off. ^23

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