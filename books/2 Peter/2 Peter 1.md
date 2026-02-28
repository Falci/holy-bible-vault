---
type: chapter
book: 2 Peter 
book_id: 61 
chapter: 1
verses: 21
---
# 2 Peter 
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
## Chapter 1
[[people/Simon|Simon Peter]], a servant and apostle of [[people/YHVH|Jesus Christ]], to those who have obtained a like precious faith with us in the righteousness of our [[people/YHVH|God]] and [[people/YHVH|Savior]], Jesus Christ: ^1

Grace to you and peace be multiplied in the knowledge of [[people/YHVH|God]] and of [[people/YHVH|Jesus]] our [[people/YHVH|Lord]], ^2

seeing that his divine power has granted to us all things that pertain to life and godliness, through the knowledge of him who called us by his own glory and virtue; ^3

by which he has granted to us his precious and exceedingly great promises; that through these you may become partakers of the divine nature, having escaped from the corruption that is in the world by lust. ^4

Yes, and for this very cause adding on your part all diligence, in your faith supply moral excellence; and in moral excellence, knowledge; ^5

and in knowledge, self-control; and in self-control patience; and in patience godliness; ^6

and in godliness brotherly affection; and in brotherly affection, love. ^7

For if these things are yours and abound, they make you to be not idle nor unfruitful to the knowledge of our [[people/YHVH|Lord Jesus Christ]]. ^8

For he who lacks these things is blind, seeing only what is near, having forgotten the cleansing from his old sins. ^9

Therefore, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} be more diligent to make your calling and election sure.  For if you do these things, you will never stumble. ^10

For thus you will be richly supplied with the entrance into the eternal Kingdom of our [[people/YHVH|Lord]] and [[people/YHVH|Savior]], [[people/YHVH|Jesus Christ]]. ^11

Therefore I will not be negligent to remind you of these things, though you know them, and are established in the present truth. ^12

I think it right, as long as I am in this tent, to stir you up by reminding you; ^13

knowing that the putting off of my tent comes swiftly, even as our [[people/YHVH|Lord Jesus Christ]] made clear to me. ^14

Yes, I will make every effort that you may always be able to remember these things even after my departure. ^15

For we did not follow cunningly devised fables, when we made known to you the power and coming of our [[people/YHVH|Lord Jesus Christ]], but we were eyewitnesses of his majesty. ^16

For he received from God the Father honor and glory, when the voice came to him from the Majestic Glory, "This is my beloved Son, in whom I am well pleased."{Matthew 17:5; Mark 9:7; Luke 9:35} ^17

We heard this voice come out of heaven when we were with him on the holy mountain. ^18

We have the more sure word of prophecy; and you do well that you heed it, as to a lamp shining in a dark place, until the day dawns, and the morning star arises in your hearts: ^19

knowing this first, that no prophecy of Scripture is of private interpretation. ^20

For no prophecy ever came by the will of man:  but holy men of [[people/YHVH|God]] spoke, being moved by the Holy Spirit. ^21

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