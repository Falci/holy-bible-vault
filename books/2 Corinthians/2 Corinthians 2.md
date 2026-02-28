---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 2
verses: 17
---
# 2 Corinthians 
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
But I determined this for myself, that I would not come to you again in sorrow. ^1

For if I make you sorry, then who will make me glad but he who is made sorry by me? ^2

And I wrote this very thing to you, so that, when I came, I wouldn't have sorrow from them of whom I ought to rejoice; having confidence in you all, that my joy would be shared by all of you. ^3

For out of much affliction and anguish of heart I wrote to you with many tears, not that you should be made sorry, but that you might know the love that I have so abundantly for you. ^4

But if any has caused sorrow, he has caused sorrow, not to me, but in part (that I not press too heavily) to you all. ^5

Sufficient to such a one is this punishment which was inflicted by the many; ^6

so that on the contrary you should rather forgive him and comfort him, lest by any means such a one should be swallowed up with his excessive sorrow. ^7

Therefore I beg you to confirm your love toward him. ^8

For to this end I also wrote, that I might know the proof of you, whether you are obedient in all things. ^9

Now I also forgive whomever you forgive anything. For if indeed I have forgiven anything, I have forgiven that one for your sakes in the presence of [[people/YHVH|Christ]], ^10

that no advantage may be gained over us by [[people/Satan|Satan]]; for we are not ignorant of his schemes. ^11

Now when I came to Troas for the Good News of [[people/YHVH|Christ]], and when a door was opened to me in the [[people/YHVH|Lord]], ^12

I had no relief for my spirit, because I didn't find [[people/Titus|Titus]], my brother, but taking my leave of them, I went out into Macedonia. ^13

Now thanks be to [[people/YHVH|God]], who always leads us in triumph in [[people/YHVH|Christ]], and reveals through us the sweet aroma of his knowledge in every place. ^14

For we are a sweet aroma of [[people/YHVH|Christ]] to [[people/YHVH|God]], in those who are saved, and in those who perish; ^15

to the one a stench from death to death; to the other a sweet aroma from life to life.  Who is sufficient for these things? ^16

For we are not as so many, peddling the word of [[people/YHVH|God]]. But as of sincerity, but as of God, in the sight of God, we speak in [[people/YHVH|Christ]]. ^17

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