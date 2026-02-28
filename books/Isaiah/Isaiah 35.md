---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 35
verses: 10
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
## Chapter 35
The wilderness and the dry land will be glad.  The desert will rejoice and blossom like a rose. ^1

It will blossom abundantly, and rejoice even with joy and singing. Lebanon's glory Lebanon will be given to it, the excellence of Carmel and Sharon.  They will see Yahweh's glory, the excellence of our [[people/YHVH|God]]. ^2

Strengthen the weak hands, and make firm the feeble knees. ^3

Tell those who have a fearful heart, "Be strong.  Don't be afraid. Behold, your [[people/YHVH|God]] will come with vengeance, God's retribution. He will come and save you. ^4

Then the eyes of the blind will be opened, and the ears of the deaf will be unstopped. ^5

Then the lame man will leap like a deer, and the tongue of the mute will sing; for waters will break out in the wilderness, and streams in the desert. ^6

The burning sand will become a pool, and the thirsty ground springs of water.  Grass with reeds and rushes will be in the habitation of jackals, where they lay. ^7

A highway will be there, a road, and it will be called The Holy Way. The unclean shall not pass over it, but it will be for those who walk in the Way.  Wicked fools will not go there. ^8

No lion will be there, nor will any ravenous animal go up on it. They will not be found there; but the redeemed will walk there. ^9

The Yahweh's ransomed ones will return, and come with singing to Zion; and everlasting joy will be on their heads. They will obtain gladness and joy, and sorrow and sighing will flee away." ^10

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