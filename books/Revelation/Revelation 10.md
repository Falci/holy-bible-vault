---
type: chapter
book: Revelation 
book_id: 66 
chapter: 10
verses: 11
---
# Revelation 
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
## Chapter 10
I saw a mighty angel coming down out of the sky, clothed with a cloud.  A rainbow was on his head.  His face was like the sun, and his feet like pillars of fire. ^1

He had in his hand a little open book.  He set his right foot on the sea, and his left on the land. ^2

He cried with a loud voice, as a lion roars.  When he cried, the seven thunders uttered their voices. ^3

When the seven thunders sounded, I was about to write; but I heard a voice from the sky saying, "Seal up the things which the seven thunders said, and don't write them." ^4

The angel who I saw standing on the sea and on the land lifted up his right hand to the sky, ^5

and swore by him who lives forever and ever, who created heaven and the things that are in it, the earth and the things that are in it, and the sea and the things that are in it, that there will no longer be delay, ^6

but in the days of the voice of the seventh angel, when he is about to sound, then the mystery of [[people/YHVH|God]] is finished, as he declared to his servants, the prophets. ^7

The voice which I heard from heaven, again speaking with me, said, "Go, take the book which is open in the hand of the angel who stands on the sea and on the land." ^8

I went to the angel, telling him to give me the little book. He said to me, "Take it, and eat it up.  It will make your stomach bitter, but in your mouth it will be as sweet as honey." ^9

I took the little book out of the angel's hand, and ate it up. It was as sweet as honey in my mouth.  When I had eaten it, my stomach was made bitter. ^10

They told me, "You must prophesy again over many peoples, nations, languages, and kings." ^11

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