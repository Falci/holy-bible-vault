---
type: chapter
book: Revelation 
book_id: 66 
chapter: 5
verses: 14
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
## Chapter 5
I saw, in the right hand of him who sat on the throne, a book written inside and outside, sealed shut with seven seals. ^1

I saw a mighty angel proclaiming with a loud voice, "Who is worthy to open the book, and to break its seals?" ^2

No one in heaven above, or on the earth, or under the earth, was able to open the book, or to look in it. ^3

And I wept much, because no one was found worthy to open the book, or to look in it. ^4

One of the elders said to me, "Don't weep.  Behold, the Lion who is of the tribe of Judah, the Root of David, has overcome; he who opens the book and its seven seals." ^5

I saw in the midst of the throne and of the four living creatures, and in the midst of the elders, a [[people/YHVH|Lamb]] standing, as though it had been slain, having seven horns, and seven eyes, which are the seven Spirits of [[people/YHVH|God]], sent out into all the earth. ^6

Then he came, and he took it out of the right hand of him who sat on the throne. ^7

Now when he had taken the book, the four living creatures and the twenty-four elders fell down before the [[people/YHVH|Lamb]], each one having a harp, and golden bowls full of incense, which are the prayers of the saints. ^8

They sang a new song, saying, "You are worthy to take the book, and to open its seals:  for you were killed, and bought us for [[people/YHVH_2|God]] with your blood, out of every tribe, language, people, and nation, ^9

and made us kings and priests to our [[people/YHVH_2|God]], and we will reign on earth." ^10

I saw, and I heard something like a voice of many angels around the throne, the living creatures, and the elders; and the number of them was ten thousands of ten thousands, and thousands of thousands; ^11

saying with a loud voice, "Worthy is the [[people/YHVH|Lamb]] who has been killed to receive the power, wealth, wisdom, strength, honor, glory, and blessing!" ^12

I heard every created thing which is in heaven, on the earth, under the earth, on the sea, and everything in them, saying, "To him who sits on the throne, and to the [[people/YHVH|Lamb]] be the blessing, the honor, the glory, and the dominion, forever and ever! Amen!{TR omits "Amen!"}" ^13

The four living creatures said, "Amen!"  The {TR adds "twenty-four"}elders fell down and worshiped.{TR adds "the one living forever and ever"} ^14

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