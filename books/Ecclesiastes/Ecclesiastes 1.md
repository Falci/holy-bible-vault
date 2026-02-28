---
type: chapter
book: Ecclesiastes 
book_id: 21 
chapter: 1
verses: 18
---
# Ecclesiastes 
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
## Chapter 1
The words of the [[people/Solomon|Preacher]], the son of [[people/David|David]], king in Jerusalem: ^1

"Vanity of vanities," says the [[people/Solomon|Preacher]]; "Vanity of vanities, all is vanity." ^2

What does man gain from all his labor in which he labors under the sun? ^3

One generation goes, and another generation comes; but the earth remains forever. ^4

The sun also rises, and the sun goes down, and hurries to its place where it rises. ^5

The wind goes toward the south, and turns around to the north. It turns around continually as it goes, and the wind returns again to its courses. ^6

All the rivers run into the sea, yet the sea is not full. To the place where the rivers flow, there they flow again. ^7

All things are full of weariness beyond uttering.  The eye is not satisfied with seeing, nor the ear filled with hearing. ^8

That which has been is that which shall be; and that which has been done is that which shall be done:  and there is no new thing under the sun. ^9

Is there a thing of which it may be said, "Behold, this is new?" It has been long ago, in the ages which were before us. ^10

There is no memory of the former; neither shall there be any memory of the latter that are to come, among those that shall come after. ^11

I, the [[people/Solomon|Preacher]], was king over Israel in Jerusalem. ^12

I applied my heart to seek and to search out by wisdom concerning all that is done under the sky.  It is a heavy burden that [[people/YHVH|God]] has given to the sons of men to be afflicted with. ^13

I have seen all the works that are done under the sun; and behold, all is vanity and a chasing after wind. ^14

That which is crooked can't be made straight; and that which is lacking can't be counted. ^15

I said to myself, "Behold, I have obtained for myself great wisdom above all who were before me in Jerusalem. Yes, my heart has had great experience of wisdom and knowledge." ^16

I applied my heart to know wisdom, and to know madness and folly. I perceived that this also was a chasing after wind. ^17

For in much wisdom is much grief; and he who increases knowledge increases sorrow. ^18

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