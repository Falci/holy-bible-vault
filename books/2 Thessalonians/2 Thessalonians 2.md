---
type: chapter
book: 2 Thessalonians 
book_id: 53 
chapter: 2
verses: 17
---
# 2 Thessalonians 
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
## Chapter 2
Now, brothers, concerning the coming of our [[people/YHVH|Lord Jesus Christ]], and our gathering together to him, we ask you ^1

not to be quickly shaken in your mind, nor yet be troubled, either by spirit, or by word, or by letter as from us, saying that the day of Christ had come. ^2

Let no one deceive you in any way.  For it will not be, unless the departure comes first, and the man of sin is revealed, the son of destruction, ^3

he who opposes and exalts himself against all that is called [[people/YHVH|God]] or that is worshiped; so that he sits as God in the temple of God, setting himself up as God. ^4

Don't you remember that, when I was still with you, I told you these things? ^5

Now you know what is restraining him, to the end that he may be revealed in his own season. ^6

For the mystery of lawlessness already works.  Only there is one who restrains now, until he is taken out of the way. ^7

Then the lawless one will be revealed, whom the [[people/YHVH|Lord]] will kill with the breath of his mouth, and destroy by the manifestation of his coming; ^8

even he whose coming is according to the working of [[people/Satan|Satan]] with all power and signs and lying wonders, ^9

and with all deception of wickedness for those who are being lost, because they didn't receive the love of the truth, that they might be saved. ^10

Because of this, [[people/YHVH|God]] sends them a working of error, that they should believe a lie; ^11

that they all might be judged who didn't believe the truth, but had pleasure in unrighteousness. ^12

But we are bound to always give thanks to [[people/YHVH|God]] for you, brothers loved by the [[people/YHVH|Lord]], because God chose you from the beginning for salvation through sanctification of the Spirit and belief in the truth; ^13

to which he called you through our Good News, for the obtaining of the glory of our [[people/YHVH|Lord Jesus Christ]]. ^14

So then, brothers, stand firm, and hold the traditions which you were taught by us, whether by word, or by letter. ^15

Now our [[people/YHVH|Lord Jesus Christ]] himself, and [[people/YHVH_2|God our Father]], who loved us and gave us eternal comfort and good hope through grace, ^16

comfort your hearts and establish you in every good work and word. ^17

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