---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 54
verses: 17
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
## Chapter 54
Sing, barren, you who didn't bear; break forth into singing, and cry aloud, you who did not travail with child: for more are the children of the desolate than the children of the married wife, says Yahweh. ^1

Enlarge the place of your tent, and let them stretch forth the curtains of your habitations; don't spare: lengthen your cords, and strengthen your stakes. ^2

For you shall spread aboard on the right hand and on the left; and your seed shall possess the nations, and make the desolate cities to be inhabited. ^3

Don't be afraid; for you shall not be ashamed: neither be confounded; for you shall not be disappointed: for you shall forget the shame of your youth; and the reproach of your widowhood shall you remember no more. ^4

For your [[people/YHVH|Maker]] is your husband; Yahweh of Armies is his name: and the [[people/YHVH|Holy One of Israel]] is your [[people/YHVH|Redeemer]]; the God of the whole earth shall he be called. ^5

For Yahweh has called you as a wife forsaken and grieved in spirit, even a wife of youth, when she is cast off, says your [[people/YHVH|God]]. ^6

For a small moment have I forsaken you; but with great mercies will I gather you. ^7

In overflowing wrath I hid my face from you for a moment; but with everlasting loving kindness will I have mercy on you, says Yahweh your Redeemer. ^8

For this is [as] the waters of [[people/Noah|Noah]] to me; for as I have sworn that the waters of Noah shall no more go over the earth, so have I sworn that I will not be angry with you, nor rebuke you. ^9

For the mountains may depart, and the hills be removed; but my loving kindness shall not depart from you, neither shall my covenant of peace be removed, says Yahweh who has mercy on you. ^10

You afflicted, tossed with storms, and not comforted, behold, I will set your stones in beautiful colors, and lay your foundations with sapphires. ^11

I will make your pinnacles of rubies, and your gates of sparkling jewels, and all your walls of precious stones. ^12

All your children shall be taught of Yahweh; and great shall be the peace of your children. ^13

In righteousness shall you be established:  you shall be far from oppression, for you shall not be afraid; and from terror, for it shall not come near you. ^14

Behold, they may gather together, but not by me:  whoever shall gather together against you shall fall because of you. ^15

Behold, I have created the smith who blows the fire of coals, and brings forth a weapon for his work; and I have created the waster to destroy. ^16

No weapon that is formed against you shall prosper; and every tongue that shall rise against you in judgment you shall condemn. This is the heritage of the servants of Yahweh, and their righteousness which is of me, says Yahweh. ^17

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