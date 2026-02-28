---
type: chapter
book: Psalms 
book_id: 19 
chapter: 139
verses: 24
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
## Chapter 139
<<For the Chief Musician.  A Psalm by David.>> Yahweh, you have searched me, and you know me. ^1

You know my sitting down and my rising up.  You perceive my thoughts from afar. ^2

You search out my path and my lying down, and are acquainted with all my ways. ^3

For there is not a word on my tongue, but, behold, Yahweh, you know it altogether. ^4

You hem me in behind and before.  You laid your hand on me. ^5

This knowledge is beyond me.  It's lofty.  I can't attain it. ^6

Where could I go from your Spirit?  Or where could I flee from your presence? ^7

If I ascend up into heaven, you are there.  If I make my bed in Sheol, behold, you are there! ^8

If I take the wings of the dawn, and settle in the uttermost parts of the sea; ^9

Even there your hand will lead me, and your right hand will hold me. ^10

If I say, "Surely the darkness will overwhelm me; the light around me will be night;" ^11

even the darkness doesn't hide from you, but the night shines as the day.  The darkness is like light to you. ^12

For you formed my inmost being.  You knit me together in my mother's womb. ^13

I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful.  My soul knows that very well. ^14

My frame wasn't hidden from you, when I was made in secret, woven together in the depths of the earth. ^15

Your eyes saw my body.  In your book they were all written, the days that were ordained for me, when as yet there were none of them. ^16

How precious to me are your thoughts, [[people/YHVH|God]]!  How vast is the sum of them! ^17

If I would count them, they are more in number than the sand. When I wake up, I am still with you. ^18

If only you, [[people/YHVH|God]], would kill the wicked.  Get away from me, you bloodthirsty men! ^19

For they speak against you wickedly.  Your enemies take your name in vain. ^20

Yahweh, don't I hate those who hate you?  Am I not grieved with those who rise up against you? ^21

I hate them with perfect hatred.  They have become my enemies. ^22

Search me, [[people/YHVH|God]], and know my heart.  Try me, and know my thoughts. ^23

See if there is any wicked way in me, and lead me in the everlasting way. ^24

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