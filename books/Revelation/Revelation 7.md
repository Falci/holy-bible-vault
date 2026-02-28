---
type: chapter
book: Revelation 
book_id: 66 
chapter: 7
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
## Chapter 7
After this, I saw four angels standing at the four corners of the earth, holding the four winds of the earth, so that no wind would blow on the earth, or on the sea, or on any tree. ^1

I saw another angel ascend from the sunrise, having the seal of the living God.  He cried with a loud voice to the four angels to whom it was given to harm the earth and the sea, ^2

saying, "Don't harm the earth, neither the sea, nor the trees, until we have sealed the bondservants of our [[people/YHVH|God]] on their foreheads!" ^3

I heard the number of those who were sealed, one hundred forty-four thousand, sealed out of every tribe of the children of [[people/Jacob|Israel]]: ^4

of the tribe of [[people/Judah|Judah]] were sealed twelve thousand, of the tribe of [[people/Reuben|Reuben]] twelve thousand, of the tribe of [[people/Gad|Gad]] twelve thousand, ^5

of the tribe of [[people/Asher|Asher]] twelve thousand, of the tribe of [[people/Naphtali|Naphtali]] twelve thousand, of the tribe of [[people/Manasseh|Manasseh]] twelve thousand, ^6

of the tribe of [[people/Simeon|Simeon]] twelve thousand, of the tribe of [[people/Levi|Levi]] twelve thousand, of the tribe of [[people/Issachar|Issachar]] twelve thousand, ^7

of the tribe of [[people/Zebulun|Zebulun]] twelve thousand, of the tribe of [[people/Joseph|Joseph]] twelve thousand, of the tribe of [[people/Benjamin|Benjamin]] were sealed twelve thousand. ^8

After these things I looked, and behold, a great multitude, which no man could number, out of every nation and of all tribes, peoples, and languages, standing before the throne and before the [[people/YHVH|Lamb]], dressed in white robes, with palm branches in their hands. ^9

They cried with a loud voice, saying, "Salvation be to our [[people/YHVH_2|God]], who sits on the throne, and to the [[people/YHVH|Lamb]]!" ^10

All the angels were standing around the throne, the elders, and the four living creatures; and they fell on their faces before his throne, and worshiped [[people/YHVH_2|God]], ^11

saying, "Amen!  Blessing, glory, wisdom, thanksgiving, honor, power, and might, be to our [[people/YHVH_2|God]] forever and ever!  Amen." ^12

One of the elders answered, saying to me, "These who are arrayed in white robes, who are they, and from where did they come?" ^13

I told him, "My lord, you know."  He said to me, "These are those who came out of the great tribulation. They washed their robes, and made them white in the [[people/YHVH|Lamb]]'s blood. ^14

Therefore they are before the throne of [[people/YHVH_2|God]], they serve him day and night in his temple.  He who sits on the throne will spread his tent over them. ^15

They will never be hungry, neither thirsty any more; neither will the sun beat on them, nor any heat; ^16

for the [[people/YHVH|Lamb]] who is in the midst of the throne shepherds them, and leads them to springs of waters of life.  And [[people/YHVH_2|God]] will wipe away every tear from their eyes." ^17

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