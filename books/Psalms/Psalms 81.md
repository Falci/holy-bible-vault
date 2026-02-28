---
type: chapter
book: Psalms 
book_id: 19 
chapter: 81
verses: 16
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
## Chapter 81
<<For the Chief Musician.  On an instrument of Gath. By Asaph.>> Sing aloud to [[people/YHVH|God]], our strength!  Make a joyful shout to the [[people/YHVH|God of Jacob]]! ^1

Raise a song, and bring here the tambourine, the pleasant lyre with the harp. ^2

Blow the trumpet at the New Moon, at the full moon, on our feast day. ^3

For it is a statute for Israel, an ordinance of the [[people/YHVH|God of Jacob]]. ^4

He appointed it in Joseph for a testimony, when he went out over the land of Egypt, I heard a language that I didn't know. ^5

"I removed his shoulder from the burden.  His hands were freed from the basket. ^6

You called in trouble, and I delivered you.  I answered you in the secret place of thunder.  I tested you at the waters of Meribah."  Selah. ^7

"Hear, my people, and I will testify to you, Israel, if you would listen to me! ^8

There shall be no strange god in you, neither shall you worship any foreign god. ^9

I am Yahweh, your God, who brought you up out of the land of Egypt. Open your mouth wide, and I will fill it. ^10

But my people didn't listen to my voice.  Israel desired none of me. ^11

So I let them go after the stubbornness of their hearts, that they might walk in their own counsels. ^12

Oh that my people would listen to me, that Israel would walk in my ways! ^13

I would soon subdue their enemies, and turn my hand against their adversaries. ^14

The haters of Yahweh would cringe before him, and their punishment would last forever. ^15

But he would have also fed them with the finest of the wheat. I will satisfy you with honey out of the rock." ^16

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