---
type: chapter
book: Psalms 
book_id: 19 
chapter: 39
verses: 13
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
## Chapter 39
<<For the Chief Musician.  For Jeduthun.  A Psalm by David.>> I said, "I will watch my ways, so that I don't sin with my tongue. I will keep my mouth with a bridle while the wicked is before me." ^1

I was mute with silence.  I held my peace, even from good. My sorrow was stirred. ^2

My heart was hot within me.  While I meditated, the fire burned: I spoke with my tongue: ^3

"Yahweh, show me my end, what is the measure of my days. Let me know how frail I am. ^4

Behold, you have made my days handbreadths.  My lifetime is as nothing before you.  Surely every man stands as a breath."  Selah. ^5

"Surely every man walks like a shadow.  Surely they busy themselves in vain.  He heaps up, and doesn't know who shall gather. ^6

Now, [[people/YHVH|Lord]], what do I wait for?  My hope is in you. ^7

Deliver me from all my transgressions.  Don't make me the reproach of the foolish. ^8

I was mute.  I didn't open my mouth, because you did it. ^9

Remove your scourge away from me.  I am overcome by the blow of your hand. ^10

When you rebuke and correct man for iniquity, You consume his wealth like a moth.  Surely every man is but a breath."  Selah. ^11

"Hear my prayer, Yahweh, and give ear to my cry. Don't be silent at my tears.  For I am a stranger with you, a foreigner, as all my fathers were. ^12

Oh spare me, that I may recover strength, before I go away, and exist no more." ^13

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