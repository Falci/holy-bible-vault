---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 8
verses: 36
---
# Proverbs 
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
Doesn't wisdom cry out?  Doesn't understanding raise her voice? ^1

On the top of high places by the way, where the paths meet, she stands. ^2

Beside the gates, at the entry of the city, at the entry doors, she cries aloud: ^3

"To you men, I call!  I send my voice to the sons of mankind. ^4

You simple, understand prudence.  You fools, be of an understanding heart. ^5

Hear, for I will speak excellent things.  The opening of my lips is for right things. ^6

For my mouth speaks truth.  Wickedness is an abomination to my lips. ^7

All the words of my mouth are in righteousness. There is nothing crooked or perverse in them. ^8

They are all plain to him who understands, right to those who find knowledge. ^9

Receive my instruction rather than silver; knowledge rather than choice gold. ^10

For wisdom is better than rubies.  All the things that may be desired can't be compared to it. ^11

"I, wisdom, have made prudence my dwelling.  Find out knowledge and discretion. ^12

The fear of Yahweh is to hate evil.  I hate pride, arrogance, the evil way, and the perverse mouth. ^13

Counsel and sound knowledge are mine.  I have understanding and power. ^14

By me kings reign, and princes decree justice. ^15

By me princes rule; nobles, and all the righteous rulers of the earth. ^16

I love those who love me.  Those who seek me diligently will find me. ^17

With me are riches, honor, enduring wealth, and prosperity. ^18

My fruit is better than gold, yes, than fine gold; my yield than choice silver. ^19

I walk in the way of righteousness, in the midst of the paths of justice; ^20

That I may give wealth to those who love me. I fill their treasuries. ^21

"Yahweh possessed me in the beginning of his work, before his deeds of old. ^22

I was set up from everlasting, from the beginning, before the earth existed. ^23

When there were no depths, I was brought forth, when there were no springs abounding with water. ^24

Before the mountains were settled in place, before the hills, I was brought forth; ^25

while as yet he had not made the earth, nor the fields, nor the beginning of the dust of the world. ^26

When he established the heavens, I was there; when he set a circle on the surface of the deep, ^27

when he established the clouds above, when the springs of the deep became strong, ^28

when he gave to the sea its boundary, that the waters should not violate his commandment, when he marked out the foundations of the earth; ^29

then I was the craftsman by his side.  I was a delight day by day, always rejoicing before him, ^30

Rejoicing in his whole world.  My delight was with the sons of men. ^31

"Now therefore, my sons, listen to me, for blessed are those who keep my ways. ^32

Hear instruction, and be wise.  Don't refuse it. ^33

Blessed is the man who hears me, watching daily at my gates, waiting at my door posts. ^34

For whoever finds me, finds life, and will obtain favor from Yahweh. ^35

But he who sins against me wrongs his own soul. All those who hate me love death." ^36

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