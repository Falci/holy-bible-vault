---
type: chapter
book: Psalms 
book_id: 19 
chapter: 86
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
## Chapter 86
<<A Prayer by David.>> Hear, Yahweh, and answer me, for I am poor and needy. ^1

Preserve my soul, for I am godly.  You, my [[people/YHVH|God]], save your servant who trusts in you. ^2

Be merciful to me, [[people/YHVH|Lord]], for I call to you all day long. ^3

Bring joy to the soul of your servant, for to you, [[people/YHVH|Lord]], do I lift up my soul. ^4

For you, [[people/YHVH|Lord]], are good, and ready to forgive; abundant in loving kindness to all those who call on you. ^5

Hear, Yahweh, my prayer.  Listen to the voice of my petitions. ^6

In the day of my trouble I will call on you, for you will answer me. ^7

There is no one like you among the gods, [[people/YHVH|Lord]], nor any deeds like your deeds. ^8

All nations you have made will come and worship before you, [[people/YHVH|Lord]]. They shall glorify your name. ^9

For you are great, and do wondrous things.  You are [[people/YHVH|God]] alone. ^10

Teach me your way, Yahweh.  I will walk in your truth. Make my heart undivided to fear your name. ^11

I will praise you, [[people/YHVH|Lord]] my [[people/YHVH|God]], with my whole heart. I will glorify your name forevermore. ^12

For your loving kindness is great toward me.  You have delivered my soul from the lowest Sheol. ^13

[[people/YHVH|God]], the proud have risen up against me.  A company of violent men have sought after my soul, and they don't hold regard for you before them. ^14

But you, [[people/YHVH|Lord]], are a merciful and gracious [[people/YHVH|God]], slow to anger, and abundant in loving kindness and truth. ^15

Turn to me, and have mercy on me!  Give your strength to your servant.  Save the son of your handmaid. ^16

Show me a sign of your goodness, that those who hate me may see it, and be shamed, because you, Yahweh, have helped me, and comforted me. ^17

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