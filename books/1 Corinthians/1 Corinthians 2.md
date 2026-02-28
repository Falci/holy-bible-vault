---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 2
verses: 16
---
# 1 Corinthians 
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
When I came to you, brothers, I didn't come with excellence of speech or of wisdom, proclaiming to you the testimony of [[people/YHVH|God]]. ^1

For I determined not to know anything among you, except [[people/YHVH|Jesus Christ]], and him crucified. ^2

I was with you in weakness, in fear, and in much trembling. ^3

My speech and my preaching were not in persuasive words of human wisdom, but in demonstration of the Spirit and of power, ^4

that your faith wouldn't stand in the wisdom of men, but in the power of [[people/YHVH|God]]. ^5

We speak wisdom, however, among those who are full grown; yet a wisdom not of this world, nor of the rulers of this world, who are coming to nothing. ^6

But we speak [[people/YHVH|God]]'s wisdom in a mystery, the wisdom that has been hidden, which God foreordained before the worlds for our glory, ^7

which none of the rulers of this world has known.  For had they known it, they wouldn't have crucified the [[people/YHVH|Lord]] of glory. ^8

But as it is written, "Things which an eye didn't see, and an ear didn't hear, which didn't enter into the heart of man, these [[people/YHVH|God]] has prepared for those who love him."{Isaiah 64:4} ^9

But to us, [[people/YHVH|God]] revealed them through the Spirit. For the Spirit searches all things, yes, the deep things of God. ^10

For who among men knows the things of a man, except the spirit of the man, which is in him?  Even so, no one knows the things of [[people/YHVH|God]], except God's Spirit. ^11

But we received, not the spirit of the world, but the Spirit which is from [[people/YHVH|God]], that we might know the things that were freely given to us by God. ^12

Which things also we speak, not in words which man's wisdom teaches, but which the Holy Spirit teaches, comparing spiritual things with spiritual things. ^13

Now the natural man doesn't receive the things of [[people/YHVH|God]]'s Spirit, for they are foolishness to him, and he can't know them, because they are spiritually discerned. ^14

But he who is spiritual discerns all things, and he himself is judged by no one. ^15

"For who has known the mind of the Lord, that he should instruct him?"{Isaiah 40:13} But we have [[people/YHVH|Christ]]'s mind. ^16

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