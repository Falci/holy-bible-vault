---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 5
verses: 13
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
## Chapter 5
It is actually reported that there is sexual immorality among you, and such sexual immorality as is not even named among the Gentiles, that one has his father's wife. ^1

You are puffed up, and didn't rather mourn, that he who had done this deed might be removed from among you. ^2

For I most certainly, as being absent in body but present in spirit, have already, as though I were present, judged him who has done this thing. ^3

In the name of our [[people/YHVH|Lord Jesus]] Christ, you being gathered together, and my spirit, with the power of our Lord Jesus Christ, ^4

are to deliver such a one to [[people/Satan|Satan]] for the destruction of the flesh, that the spirit may be saved in the day of the [[people/YHVH|Lord Jesus]]. ^5

Your boasting is not good.  Don't you know that a little yeast leavens the whole lump? ^6

Purge out the old yeast, that you may be a new lump, even as you are unleavened.  For indeed [[people/YHVH|Christ]], our Passover, has been sacrificed in our place. ^7

Therefore let us keep the feast, not with old yeast, neither with the yeast of malice and wickedness, but with the unleavened bread of sincerity and truth. ^8

I wrote to you in my letter to have no company with sexual sinners; ^9

yet not at all meaning with the sexual sinners of this world, or with the covetous and extortioners, or with idolaters; for then you would have to leave the world. ^10

But as it is, I wrote to you not to associate with anyone who is called a brother who is a sexual sinner, or covetous, or an idolater, or a slanderer, or a drunkard, or an extortioner. Don't even eat with such a person. ^11

For what have I to do with also judging those who are outside? Don't you judge those who are within? ^12

But those who are outside, [[people/YHVH|God]] judges.  "Put away the wicked man from among yourselves."{Deuteronomy 17:7; 19:19; 21:21; 22:21; 24:7} ^13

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