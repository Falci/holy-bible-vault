---
type: chapter
book: Psalms 
book_id: 19 
chapter: 32
verses: 11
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
## Chapter 32
<<By David.  A contemplative psalm.>> Blessed is he whose disobedience is forgiven, whose sin is covered. ^1

Blessed is the man to whom Yahweh doesn't impute iniquity, in whose spirit there is no deceit. ^2

When I kept silence, my bones wasted away through my groaning all day long. ^3

For day and night your hand was heavy on me.  My strength was sapped in the heat of summer.  Selah. ^4

I acknowledged my sin to you.  I didn't hide my iniquity. I said, I will confess my transgressions to Yahweh, and you forgave the iniquity of my sin.  Selah. ^5

For this, let everyone who is godly pray to you in a time when you may be found.  Surely when the great waters overflow, they shall not reach to him. ^6

You are my hiding place.  You will preserve me from trouble. You will surround me with songs of deliverance.  Selah. ^7

I will instruct you and teach you in the way which you shall go. I will counsel you with my eye on you. ^8

Don't be like the horse, or like the mule, which have no understanding, who are controlled by bit and bridle, or else they will not come near to you. ^9

Many sorrows come to the wicked, but loving kindness shall surround him who trusts in Yahweh. ^10

Be glad in Yahweh, and rejoice, you righteous!  Shout for joy, all you who are upright in heart! ^11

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