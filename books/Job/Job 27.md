---
type: chapter
book: Job 
book_id: 18 
chapter: 27
verses: 23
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
## Chapter 27
[[people/Job|Job]] again took up his parable, and said, ^1

"As [[people/YHVH|God]] lives, who has taken away my right, the [[people/YHVH|Almighty]], who has made my soul bitter. ^2

(For the length of my life is still in me, and the spirit of [[people/YHVH|God]] is in my nostrils); ^3

surely my lips shall not speak unrighteousness, neither shall my tongue utter deceit. ^4

Far be it from me that I should justify you.  Until I die I will not put away my integrity from me. ^5

I hold fast to my righteousness, and will not let it go. My heart shall not reproach me so long as I live. ^6

"Let my enemy be as the wicked.  Let him who rises up against me be as the unrighteous. ^7

For what is the hope of the godless, when he is cut off, when [[people/YHVH|God]] takes away his life? ^8

Will [[people/YHVH|God]] hear his cry when trouble comes on him? ^9

Will he delight himself in the [[people/YHVH|Almighty]], and call on [[people/YHVH|God]] at all times? ^10

I will teach you about the hand of [[people/YHVH|God]].  That which is with the [[people/YHVH|Almighty]] will I not conceal. ^11

Behold, all of you have seen it yourselves; why then have you become altogether vain? ^12

"This is the portion of a wicked man with [[people/YHVH|God]], the heritage of oppressors, which they receive from the [[people/YHVH|Almighty]]. ^13

If his children are multiplied, it is for the sword. His offspring shall not be satisfied with bread. ^14

Those who remain of him shall be buried in death. His widows shall make no lamentation. ^15

Though he heap up silver as the dust, and prepare clothing as the clay; ^16

he may prepare it, but the just shall put it on, and the innocent shall divide the silver. ^17

He builds his house as the moth, as a booth which the watchman makes. ^18

He lies down rich, but he shall not do so again. He opens his eyes, and he is not. ^19

Terrors overtake him like waters.  A storm steals him away in the night. ^20

The east wind carries him away, and he departs. It sweeps him out of his place. ^21

For it hurls at him, and does not spare, as he flees away from his hand. ^22

Men shall clap their hands at him, and shall hiss him out of his place. ^23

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