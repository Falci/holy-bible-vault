---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 6
verses: 13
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
## Chapter 6
In the year that king Uzziah died, I saw the [[people/YHVH|Lord]] sitting on a throne, high and lifted up; and his train filled the temple. ^1

Above him stood the seraphim.  Each one had six wings. With two he covered his face.  With two he covered his feet. With two he flew. ^2

One called to another, and said, "Holy, holy, holy, is Yahweh of Armies!  The whole earth is full of his glory!" ^3

The foundations of the thresholds shook at the voice of him who called, and the house was filled with smoke. ^4

Then I said, "Woe is me!  For I am undone, because I am a man of unclean lips, and I dwell in the midst of a people of unclean lips: for my eyes have seen the [[people/YHVH|King]], Yahweh of Armies!" ^5

Then one of the seraphim flew to me, having a live coal in his hand, which he had taken with the tongs from off the altar. ^6

He touched my mouth with it, and said, "Behold, this has touched your lips; and your iniquity is taken away, and your sin forgiven." ^7

I heard the [[people/YHVH|Lord]]'s voice, saying, "Whom shall I send, and who will go for us?"  Then I said, "Here I am.  Send me!" ^8

He said, "Go, and tell this people, 'You hear indeed, but don't understand; and you see indeed, but don't perceive.' ^9

Make the heart of this people fat.  Make their ears heavy, and shut their eyes; lest they see with their eyes, and hear with their ears, and understand with their heart, and turn again, and be healed." ^10

Then I said, "[[people/YHVH|Lord]], how long?"  He answered, "Until cities are waste without inhabitant, and houses without man, and the land becomes utterly waste, ^11

And Yahweh has removed men far away, and the forsaken places are many in the midst of the land. ^12

If there is a tenth left in it, that also will in turn be consumed: as a terebinth, and as an oak, whose stock remains when they are felled; so the holy seed is its stock." ^13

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