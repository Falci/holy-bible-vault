---
type: chapter
book: Psalms 
book_id: 19 
chapter: 57
verses: 11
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
## Chapter 57
<<For the Chief Musician.  To the tune of "Do Not Destroy." A poem by David, when he fled from Saul, in the cave.>> Be merciful to me, [[people/YHVH|God]], be merciful to me, for my soul takes refuge in you.  Yes, in the shadow of your wings, I will take refuge, until disaster has passed. ^1

I cry out to [[people/YHVH|God]] Most High, to God who accomplishes my requests for me. ^2

He will send from heaven, and save me, he rebukes the one who is pursuing me.  Selah.  [[people/YHVH|God]] will send out his loving kindness and his truth. ^3

My soul is among lions.  I lie among those who are set on fire, even the sons of men, whose teeth are spears and arrows, and their tongue a sharp sword. ^4

Be exalted, [[people/YHVH|God]], above the heavens!  Let your glory be above all the earth! ^5

They have prepared a net for my steps.  My soul is bowed down. They dig a pit before me.  They fall into the midst of it themselves.  Selah. ^6

My heart is steadfast, [[people/YHVH|God]], my heart is steadfast. I will sing, yes, I will sing praises. ^7

Wake up, my glory!  Wake up, psaltery and harp! I will wake up the dawn. ^8

I will give thanks to you, [[people/YHVH|Lord]], among the peoples. I will sing praises to you among the nations. ^9

For your great loving kindness reaches to the heavens, and your truth to the skies. ^10

Be exalted, [[people/YHVH|God]], above the heavens.  Let your glory be over all the earth. ^11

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