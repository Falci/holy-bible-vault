---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 16
verses: 14
---
# Isaiah 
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
## Chapter 16
Send the lambs for the ruler of the land from Selah to the wilderness, to the mountain of the daughter of Zion. ^1

For it will be that as wandering birds, as a scattered nest, so will the daughters of Moab be at the fords of the Arnon. ^2

Give counsel!  Execute justice!  Make your shade like the night in the midst of the noonday!  Hide the outcasts! Don't betray the fugitive! ^3

Let my outcasts dwell with you!  As for Moab, be a hiding place for him from the face of the destroyer. For the extortioner is brought to nothing.  Destruction ceases. The oppressors are consumed out of the land. ^4

A throne will be established in loving kindness.  One will sit on it in truth, in the tent of [[people/David|David]], judging, seeking justice, and swift to do righteousness. ^5

We have heard of the pride of Moab, that he is very proud; even of his arrogance, his pride, and his wrath. His boastings are nothing. ^6

Therefore Moab will wail for Moab.  Everyone will wail. You will mourn for the raisin cakes of Kir Hareseth, utterly stricken. ^7

For the fields of Heshbon languish with the vine of Sibmah. The lords of the nations have broken down its choice branches, which reached even to Jazer, which wandered into the wilderness. Its shoots were spread abroad.  They passed over the sea. ^8

Therefore I will weep with the weeping of Jazer for the vine of Sibmah.  I will water you with my tears, Heshbon, and Elealeh: for on your summer fruits and on your harvest the battle shout has fallen. ^9

Gladness is taken away, and joy out of the fruitful field; and in the vineyards there will be no singing, neither joyful noise.  Nobody will tread out wine in the presses. I have made the shouting stop. ^10

Therefore my heart sounds like a harp for Moab, and my inward parts for Kir Heres. ^11

It will happen that when Moab presents himself, when he wearies himself on the high place, and comes to his sanctuary to pray, that he will not prevail. ^12

This is the word that Yahweh spoke concerning Moab in time past. ^13

But now Yahweh has spoken, saying, "Within three years, as a worker bound by contract would count them, the glory of Moab shall be brought into contempt, with all his great multitude; and the remnant will be very small and feeble." ^14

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