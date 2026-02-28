---
type: chapter
book: Jonah 
book_id: 32 
chapter: 2
verses: 10
---
# Jonah 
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
Then [[people/Jonah|Jonah]] prayed to Yahweh, his God, out of the fish's belly. ^1

He said, "I called because of my affliction to Yahweh. He answered me.  Out of the belly of Sheol I cried. You heard my voice. ^2

For you threw me into the depths, in the heart of the seas. The flood was all around me.  All your waves and your billows passed over me. ^3

I said, 'I have been banished from your sight; yet I will look again toward your holy temple.' ^4

The waters surrounded me, even to the soul.  The deep was around me. The weeds were wrapped around my head. ^5

I went down to the bottoms of the mountains.  The earth barred me in forever:  yet have you brought up my life from the pit, Yahweh my God. ^6

"When my soul fainted within me, I remembered Yahweh. My prayer came in to you, into your holy temple. ^7

Those who regard lying vanities forsake their own mercy. ^8

But I will sacrifice to you with the voice of thanksgiving. I will pay that which I have vowed.  Salvation belongs to Yahweh." ^9

Yahweh spoke to the fish, and it vomited out [[people/Jonah|Jonah]] on the dry land. ^10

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