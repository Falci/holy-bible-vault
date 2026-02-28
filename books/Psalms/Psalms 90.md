---
type: chapter
book: Psalms 
book_id: 19 
chapter: 90
verses: 17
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
## Chapter 90
<<A Prayer by Moses, the man of God.>> [[people/YHVH|Lord]], you have been our dwelling place for all generations. ^1

Before the mountains were brought forth, before you had formed the earth and the world, even from everlasting to everlasting, you are [[people/YHVH|God]]. ^2

You turn man to destruction, saying, "Return, you children of men." ^3

For a thousand years in your sight are just like yesterday when it is past, like a watch in the night. ^4

You sweep them away as they sleep.  In the morning they sprout like new grass. ^5

In the morning it sprouts and springs up.  By evening, it is withered and dry. ^6

For we are consumed in your anger.  We are troubled in your wrath. ^7

You have set our iniquities before you, our secret sins in the light of your presence. ^8

For all our days have passed away in your wrath. We bring our years to an end as a sigh. ^9

The days of our years are seventy, or even by reason of strength eighty years; yet their pride is but labor and sorrow, for it passes quickly, and we fly away. ^10

Who knows the power of your anger, your wrath according to the fear that is due to you? ^11

So teach us to number our days, that we may gain a heart of wisdom. ^12

Relent, Yahweh!  How long?  Have compassion on your servants! ^13

Satisfy us in the morning with your loving kindness, that we may rejoice and be glad all our days. ^14

Make us glad for as many days as you have afflicted us, for as many years as we have seen evil. ^15

Let your work appear to your servants; your glory to their children. ^16

Let the favor of the Lord our God be on us; establish the work of our hands for us; yes, establish the work of our hands. ^17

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