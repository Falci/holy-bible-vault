---
type: chapter
book: Revelation 
book_id: 66 
chapter: 4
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
## Chapter 4
After these things I looked and saw a door opened in heaven, and the first voice that I heard, like a trumpet speaking with me, was one saying, "Come up here, and I will show you the things which must happen after this." ^1

Immediately I was in the Spirit.  Behold, there was a throne set in heaven, and one sitting on the throne ^2

that looked like a jasper stone and a sardius.  There was a rainbow around the throne, like an emerald to look at. ^3

Around the throne were twenty-four thrones.  On the thrones were twenty-four elders sitting, dressed in white garments, with crowns of gold on their heads. ^4

Out of the throne proceed lightnings, sounds, and thunders. There were seven lamps of fire burning before his throne, which are the seven Spirits of [[people/YHVH|God]]. ^5

Before the throne was something like a sea of glass, similar to crystal.  In the midst of the throne, and around the throne were four living creatures full of eyes before and behind. ^6

The first creature was like a lion, and the second creature like a calf, and the third creature had a face like a man, and the fourth was like a flying eagle. ^7

The four living creatures, each one of them having six wings, are full of eyes around about and within.  They have no rest day and night, saying, "Holy, holy, holy{Hodges/Farstad MT reads "holy" 9 times instead of 3.} is the Lord God, the [[people/YHVH|Almighty]], who was and who is and who is to come!" ^8

When the living creatures give glory, honor, and thanks to him who sits on the throne, to him who lives forever and ever, ^9

the twenty-four elders fall down before him who sits on the throne, and worship him who lives forever and ever, and throw their crowns before the throne, saying, ^10

"Worthy are you, our [[people/YHVH|Lord]] and [[people/YHVH|God]], the Holy One,{TR omits "and God, the Holy One,"} to receive the glory, the honor, and the power, for you created all things, and because of your desire they existed, and were created!" ^11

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