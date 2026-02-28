---
type: chapter
book: Genesis 
book_id: 1 
chapter: 8
verses: 22
---
# Genesis 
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
## Chapter 8
[[people/YHVH|God]] remembered [[people/Noah|Noah]], all the animals, and all the livestock that were with him in the ship; and God made a wind to pass over the earth. The waters subsided. ^1

The deep's fountains and the sky's windows were also stopped, and the rain from the sky was restrained. ^2

The waters receded from the earth continually.  After the end of one hundred fifty days the waters decreased. ^3

The ship rested in the seventh month, on the seventeenth day of the month, on Ararat's mountains. ^4

The waters receded continually until the tenth month. In the tenth month, on the first day of the month, the tops of the mountains were seen. ^5

It happened at the end of forty days, that [[people/Noah|Noah]] opened the window of the ship which he had made, ^6

and he sent forth a raven.  It went back and forth, until the waters were dried up from the earth. ^7

He sent forth a dove from him, to see if the waters were abated from the surface of the ground, ^8

but the dove found no place to rest her foot, and she returned to him into the ship; for the waters were on the surface of the whole earth.  He put forth his hand, and took her, and brought her to him into the ship. ^9

He stayed yet another seven days; and again he sent forth the dove out of the ship. ^10

The dove came back to him at evening, and, behold, in her mouth was an olive leaf plucked off.  So [[people/Noah|Noah]] knew that the waters were abated from the earth. ^11

He stayed yet another seven days, and sent forth the dove; and she didn't return to him any more. ^12

It happened in the six hundred first year, in the first month, the first day of the month, the waters were dried up from the earth. [[people/Noah|Noah]] removed the covering of the ship, and looked. He saw that the surface of the ground was dried. ^13

In the second month, on the twenty-seventh day of the month, the earth was dry. ^14

[[people/YHVH|God]] spoke to [[people/Noah|Noah]], saying, ^15

"Go out of the ship, you, and your wife, and your sons, and your sons' wives with you. ^16

Bring forth with you every living thing that is with you of all flesh, including birds, livestock, and every creeping thing that creeps on the earth, that they may breed abundantly in the earth, and be fruitful, and multiply on the earth." ^17

[[people/Noah|Noah]] went forth, with his sons, his wife, and his sons' wives with him. ^18

Every animal, every creeping thing, and every bird, whatever moves on the earth, after their families, went out of the ship. ^19

[[people/Noah|Noah]] built an altar to Yahweh, and took of every clean animal, and of every clean bird, and offered burnt offerings on the altar. ^20

Yahweh smelled the sweet savor.  Yahweh said in his heart, "I will not again curse the ground any more for man's sake, because the imagination of man's heart is evil from his youth; neither will I ever again strike everything living, as I have done. ^21

While the earth remains, seed time and harvest, and cold and heat, and summer and winter, and day and night shall not cease." ^22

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