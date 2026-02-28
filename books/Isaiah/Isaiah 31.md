---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 31
verses: 9
---
# Isaiah 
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
## Chapter 31
Woe to those who go down to Egypt for help, and rely on horses, and trust in chariots because they are many, and in horsemen because they are very strong, but they don't look to the [[people/YHVH|Holy One of Israel]], and they don't seek Yahweh! ^1

Yet he also is wise, and will bring disaster, and will not call back his words, but will arise against the house of the evil-doers, and against the help of those who work iniquity. ^2

Now the Egyptians are men, and not [[people/YHVH|God]]; and their horses flesh, and not spirit.  When Yahweh stretches out his hand, both he who helps shall stumble, and he who is helped shall fall, and they all shall be consumed together. ^3

For thus says Yahweh to me, "As the lion and the young lion growling over his prey, if a multitude of shepherds is called together against him, will not be dismayed at their voice, nor abase himself for the noise of them, so Yahweh of Armies will come down to fight on Mount Zion and on its heights. ^4

As birds hovering, so Yahweh of Armies will protect Jerusalem. He will protect and deliver it.  He will pass over and preserve it." ^5

Return to him from whom you have deeply revolted, children of [[people/Jacob|Israel]]. ^6

For in that day everyone shall cast away his idols of silver and his idols of gold--sin which your own hands have made for you. ^7

"The Assyrian will fall by the sword, not of man; and the sword, not of mankind, shall devour him.  He will flee from the sword, and his young men will become subject to forced labor. ^8

His rock will pass away by reason of terror, and his princes will be afraid of the banner," says Yahweh, whose fire is in Zion, and his furnace in Jerusalem. ^9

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