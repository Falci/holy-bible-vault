---
type: chapter
book: Revelation 
book_id: 66 
chapter: 20
verses: 15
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
## Chapter 20
I saw an angel coming down out of heaven, having the key of the abyss and a great chain in his hand. ^1

He seized the dragon, the old serpent, which is [[people/Satan|the devil]] and [[people/Satan|Satan]], who deceives the whole inhabited earth, and bound him for a thousand years, ^2

and cast him into the abyss, and shut it, and sealed it over him, that he should deceive the nations no more, until the thousand years were finished.  After this, he must be freed for a short time. ^3

I saw thrones, and they sat on them, and judgment was given to them.  I saw the souls of those who had been beheaded for the testimony of [[people/YHVH|Jesus]], and for the word of [[people/YHVH|God]], and such as didn't worship the beast nor his image, and didn't receive the mark on their forehead and on their hand. They lived, and reigned with [[people/YHVH|Christ]] for the thousand years. ^4

The rest of the dead didn't live until the thousand years were finished.  This is the first resurrection. ^5

Blessed and holy is he who has part in the first resurrection. Over these, the second death has no power, but they will be priests of [[people/YHVH|God]] and of [[people/YHVH|Christ]], and will reign with him one thousand years. ^6

And after the thousand years, [[people/Satan|Satan]] will be released from his prison, ^7

and he will come out to deceive the nations which are in the four corners of the earth, Gog and Magog, to gather them together to the war; the number of whom is as the sand of the sea. ^8

They went up over the breadth of the earth, and surrounded the camp of the saints, and the beloved city.  Fire came down out of heaven from God, and devoured them. ^9

The devil who deceived them was thrown into the lake of fire and sulfur, where the beast and the false prophet are also. They will be tormented day and night forever and ever. ^10

I saw a great white throne, and him who sat on it, from whose face the earth and the heaven fled away. There was found no place for them. ^11

I saw the dead, the great and the small, standing before the throne, and they opened books.  Another book was opened, which is the book of life.  The dead were judged out of the things which were written in the books, according to their works. ^12

The sea gave up the dead who were in it. Death and Hades{or, Hell} gave up the dead who were in them. They were judged, each one according to his works. ^13

Death and Hades{or, Hell} were thrown into the lake of fire. This is the second death, the lake of fire. ^14

If anyone was not found written in the book of life, he was cast into the lake of fire. ^15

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