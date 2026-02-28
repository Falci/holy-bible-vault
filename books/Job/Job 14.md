---
type: chapter
book: Job 
book_id: 18 
chapter: 14
verses: 22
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
## Chapter 14
"Man, who is born of a woman, is of few days, and full of trouble. ^1

He comes forth like a flower, and is cut down.  He also flees like a shadow, and doesn't continue. ^2

Do you open your eyes on such a one, and bring me into judgment with you? ^3

Who can bring a clean thing out of an unclean?  Not one. ^4

Seeing his days are determined, the number of his months is with you, and you have appointed his bounds that he can't pass; ^5

Look away from him, that he may rest, until he shall accomplish, as a hireling, his day. ^6

"For there is hope for a tree, If it is cut down, that it will sprout again, that the tender branch of it will not cease. ^7

Though its root grows old in the earth, and its stock dies in the ground, ^8

yet through the scent of water it will bud, and put forth boughs like a plant. ^9

But man dies, and is laid low.  Yes, man gives up the spirit, and where is he? ^10

As the waters fail from the sea, and the river wastes and dries up, ^11

so man lies down and doesn't rise.  Until the heavens are no more, they shall not awake, nor be roused out of their sleep. ^12

"Oh that you would hide me in Sheol, that you would keep me secret, until your wrath is past, that you would appoint me a set time, and remember me! ^13

If a man dies, shall he live again?  All the days of my warfare would I wait, until my release should come. ^14

You would call, and I would answer you.  You would have a desire to the work of your hands. ^15

But now you number my steps.  Don't you watch over my sin? ^16

My disobedience is sealed up in a bag.  You fasten up my iniquity. ^17

"But the mountain falling comes to nothing.  The rock is removed out of its place; ^18

The waters wear the stones.  The torrents of it wash away the dust of the earth.  So you destroy the hope of man. ^19

You forever prevail against him, and he departs. You change his face, and send him away. ^20

His sons come to honor, and he doesn't know it. They are brought low, but he doesn't perceive it of them. ^21

But his flesh on him has pain, and his soul within him mourns." ^22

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