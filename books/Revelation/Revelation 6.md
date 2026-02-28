---
type: chapter
book: Revelation 
book_id: 66 
chapter: 6
verses: 17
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
## Chapter 6
I saw that the [[people/YHVH|Lamb]] opened one of the seven seals, and I heard one of the four living creatures saying, as with a voice of thunder, "Come and see!" ^1

And behold, a white horse, and he who sat on it had a bow. A crown was given to him, and he came forth conquering, and to conquer. ^2

When he opened the second seal, I heard the second living creature saying, "Come!" ^3

Another came forth, a red horse.  To him who sat on it was given power to take peace from the earth, and that they should kill one another.  There was given to him a great sword. ^4

When he opened the third seal, I heard the third living creature saying, "Come and see!"  And behold, a black horse, and he who sat on it had a balance in his hand. ^5

I heard a voice in the midst of the four living creatures saying, "A choenix{A choenix is a dry volume measure that is a little more than a litre (a little more than a quart).} of wheat for a denarius, and three choenix of barley for a denarius! Don't damage the oil and the wine!" ^6

When he opened the fourth seal, I heard the fourth living creature saying, "Come and see!" ^7

And behold, a pale horse, and he who sat on it, his name was [[people/Death|Death]].  Hades{or, Hell} followed with him. Authority over one fourth of the earth, to kill with the sword, with famine, with death, and by the wild animals of the earth was given to him. ^8

When he opened the fifth seal, I saw underneath the altar the souls of those who had been killed for the Word of [[people/YHVH|God]], and for the testimony of the [[people/YHVH|Lamb]] which they had. ^9

They cried with a loud voice, saying, "How long, Master, the holy and true, until you judge and avenge our blood on those who dwell on the earth?" ^10

A long white robe was given to each of them.  They were told that they should rest yet for a while, until their fellow servants and their brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} who would also be killed even as they were, should complete their course. ^11

I saw when he opened the sixth seal, and there was a great earthquake.  The sun became black as sackcloth made of hair, and the whole moon became as blood. ^12

The stars of the sky fell to the earth, like a fig tree dropping its unripe figs when it is shaken by a great wind. ^13

The sky was removed like a scroll when it is rolled up. Every mountain and island were moved out of their places. ^14

The kings of the earth, the princes, the commanding officers, the rich, the strong, and every slave and free person, hid themselves in the caves and in the rocks of the mountains. ^15

They told the mountains and the rocks, "Fall on us, and hide us from the face of him who sits on the throne, and from the wrath of the [[people/YHVH|Lamb]], ^16

for the great day of his wrath has come; and who is able to stand?" ^17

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