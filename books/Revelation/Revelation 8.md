---
type: chapter
book: Revelation 
book_id: 66 
chapter: 8
verses: 13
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
## Chapter 8
When he opened the seventh seal, there was silence in heaven for about half an hour. ^1

I saw the seven angels who stand before [[people/YHVH_2|God]], and seven trumpets were given to them. ^2

Another angel came and stood over the altar, having a golden censer. Much incense was given to him, that he should add it to the prayers of all the saints on the golden altar which was before the throne. ^3

The smoke of the incense, with the prayers of the saints, went up before [[people/YHVH_2|God]] out of the angel's hand. ^4

The angel took the censer, and he filled it with the fire of the altar, and threw it on the earth.  There followed thunders, sounds, lightnings, and an earthquake. ^5

The seven angels who had the seven trumpets prepared themselves to sound. ^6

The first sounded, and there followed hail and fire, mixed with blood, and they were thrown to the earth. One third of the earth was burnt up,{TR omits "One third of the earth was burnt up"} and one third of the trees were burnt up, and all green grass was burnt up. ^7

The second angel sounded, and something like a great burning mountain was thrown into the sea.  One third of the sea became blood, ^8

and one third of the living creatures which were in the sea died. One third of the ships were destroyed. ^9

The third angel sounded, and a great star fell from the sky, burning like a torch, and it fell on one third of the rivers, and on the springs of the waters. ^10

The name of the star is called "Wormwood." One third of the waters became wormwood.  Many people died from the waters, because they were made bitter. ^11

The fourth angel sounded, and one third of the sun was struck, and one third of the moon, and one third of the stars; so that one third of them would be darkened, and the day wouldn't shine for one third of it, and the night in the same way. ^12

I saw, and I heard an eagle,{TR reads "angel" instead of "eagle"} flying in mid heaven, saying with a loud voice, "Woe!  Woe!  Woe for those who dwell on the earth, because of the other voices of the trumpets of the three angels, who are yet to sound!" ^13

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