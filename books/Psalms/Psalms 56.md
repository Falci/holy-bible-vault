---
type: chapter
book: Psalms 
book_id: 19 
chapter: 56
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
## Chapter 56
<<For the Chief Musician.  To the tune of "Silent Dove in Distant Lands."  A poem by David, when the Philistines seized him in Gath.>> Be merciful to me, [[people/YHVH|God]], for man wants to swallow me up. All day long, he attacks and oppresses me. ^1

My enemies want to swallow me up all day long, for they are many who fight proudly against me. ^2

When I am afraid, I will put my trust in you. ^3

In [[people/YHVH|God]], I praise his word.  In God, I put my trust. I will not be afraid.  What can flesh do to me? ^4

All day long they twist my words.  All their thoughts are against me for evil. ^5

They conspire and lurk, watching my steps, they are eager to take my life. ^6

Shall they escape by iniquity?  In anger cast down the peoples, [[people/YHVH|God]]. ^7

You number my wanderings.  You put my tears into your bottle. Aren't they in your book? ^8

Then my enemies shall turn back in the day that I call. I know this, that [[people/YHVH|God]] is for me. ^9

In [[people/YHVH|God]], I will praise his word.  In Yahweh, I will praise his word. ^10

I have put my trust in [[people/YHVH|God]].  I will not be afraid. What can man do to me? ^11

Your vows are on me, [[people/YHVH|God]].  I will give thank offerings to you. ^12

For you have delivered my soul from death, and prevented my feet from falling, that I may walk before [[people/YHVH|God]] in the light of the living. ^13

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