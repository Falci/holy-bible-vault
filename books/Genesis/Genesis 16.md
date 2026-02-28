---
type: chapter
book: Genesis 
book_id: 1 
chapter: 16
verses: 16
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
## Chapter 16
Now [[people/Sarai|Sarai]], [[people/Abram|Abram]]'s wife, bore him no children.  She had a handmaid, an Egyptian, whose name was [[people/Hagar|Hagar]]. ^1

[[people/Sarai|Sarai]] said to [[people/Abram|Abram]], "See now, Yahweh has restrained me from bearing. Please go in to my handmaid.  It may be that I will obtain children by her."  Abram listened to the voice of Sarai. ^2

[[people/Sarai|Sarai]], [[people/Abram|Abram]]'s wife, took [[people/Hagar|Hagar]] the Egyptian, her handmaid, after Abram had lived ten years in the land of Canaan, and gave her to Abram her husband to be his wife. ^3

He went in to [[people/Hagar|Hagar]], and she conceived.  When she saw that she had conceived, her mistress was despised in her eyes. ^4

[[people/Sarai|Sarai]] said to [[people/Abram|Abram]], "This wrong is your fault. I gave my handmaid into your bosom, and when she saw that she had conceived, I was despised in her eyes. Yahweh judge between me and you." ^5

But [[people/Abram|Abram]] said to [[people/Sarai|Sarai]], "Behold, your maid is in your hand. Do to her whatever is good in your eyes."  Sarai dealt harshly with her, and she fled from her face. ^6

The angel of Yahweh found her by a fountain of water in the wilderness, by the fountain in the way to Shur. ^7

He said, "[[people/Hagar|Hagar]], [[people/Sarai|Sarai]]'s handmaid, where did you come from? Where are you going?"  She said, "I am fleeing from the face of my mistress Sarai." ^8

The angel of Yahweh said to her, "Return to your mistress, and submit yourself under her hands." ^9

The angel of Yahweh said to her, "I will greatly multiply your seed, that they will not be numbered for multitude." ^10

The angel of Yahweh said to her, "Behold, you are with child, and will bear a son.  You shall call his name [[people/Ishmael|Ishmael]], because Yahweh has heard your affliction. ^11

He will be like a wild donkey among men.  His hand will be against every man, and every man's hand against him. He will live opposite all of his brothers." ^12

She called the name of Yahweh who spoke to her, "You are a God who sees," for she said, "Have I even stayed alive after seeing him?" ^13

Therefore the well was called Beer Lahai Roi.{Beer Lahai Roi means "well of the one who lives and sees me."} Behold, it is between Kadesh and Bered. ^14

[[people/Hagar|Hagar]] bore a son for [[people/Abram|Abram]].  Abram called the name of his son, whom Hagar bore, [[people/Ishmael|Ishmael]]. ^15

[[people/Abram|Abram]] was eighty-six years old when [[people/Hagar|Hagar]] bore [[people/Ishmael|Ishmael]] to Abram. ^16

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