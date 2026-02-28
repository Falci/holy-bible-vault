---
type: chapter
book: Job 
book_id: 18 
chapter: 7
verses: 21
---
# Job 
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
"Isn't a man forced to labor on earth?  Aren't his days like the days of a hired hand? ^1

As a servant who earnestly desires the shadow, as a hireling who looks for his wages, ^2

so am I made to possess months of misery, wearisome nights are appointed to me. ^3

When I lie down, I say, 'When shall I arise, and the night be gone?' I toss and turn until the dawning of the day. ^4

My flesh is clothed with worms and clods of dust. My skin closes up, and breaks out afresh. ^5

My days are swifter than a weaver's shuttle, and are spent without hope. ^6

Oh remember that my life is a breath.  My eye shall no more see good. ^7

The eye of him who sees me shall see me no more. Your eyes shall be on me, but I shall not be. ^8

As the cloud is consumed and vanishes away, so he who goes down to Sheol shall come up no more. ^9

He shall return no more to his house, neither shall his place know him any more. ^10

"Therefore I will not keep silent.  I will speak in the anguish of my spirit.  I will complain in the bitterness of my soul. ^11

Am I a sea, or a sea monster, that you put a guard over me? ^12

When I say, 'My bed shall comfort me.  My couch shall ease my complaint;' ^13

then you scare me with dreams, and terrify me through visions: ^14

so that my soul chooses strangling, death rather than my bones. ^15

I loathe my life.  I don't want to live forever. Leave me alone, for my days are but a breath. ^16

What is man, that you should magnify him, that you should set your mind on him, ^17

that you should visit him every morning, and test him every moment? ^18

How long will you not look away from me, nor leave me alone until I swallow down my spittle? ^19

If I have sinned, what do I do to you, you watcher of men? Why have you set me as a mark for you, so that I am a burden to myself? ^20

Why do you not pardon my disobedience, and take away my iniquity? For now shall I lie down in the dust.  You will seek me diligently, but I shall not be." ^21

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