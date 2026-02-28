---
type: chapter
book: Genesis 
book_id: 1 
chapter: 12
verses: 20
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
## Chapter 12
Now Yahweh said to [[people/Abram|Abram]], "Get out of your country, and from your relatives, and from your father's house, to the land that I will show you. ^1

I will make of you a great nation.  I will bless you and make your name great.  You will be a blessing. ^2

I will bless those who bless you, and I will curse him who curses you.  In you will all of the families of the earth be blessed." ^3

So [[people/Abram|Abram]] went, as Yahweh had spoken to him.  [[people/Lot|Lot]] went with him. Abram was seventy-five years old when he departed out of Haran. ^4

[[people/Abram|Abram]] took [[people/Sarai|Sarai]] his wife, [[people/Lot|Lot]] his brother's son, all their substance that they had gathered, and the souls whom they had gotten in Haran, and they went forth to go into the land of Canaan. Into the land of Canaan they came. ^5

[[people/Abram|Abram]] passed through the land to the place of Shechem, to the oak of Moreh.  The Canaanite was then in the land. ^6

Yahweh appeared to [[people/Abram|Abram]] and said, "I will give this land to your seed{or, offspring}." He built an altar there to Yahweh, who appeared to him. ^7

He left from there to the mountain on the east of Bethel, and pitched his tent, having Bethel on the west, and Ai on the east.  There he built an altar to Yahweh and called on the name of Yahweh. ^8

[[people/Abram|Abram]] traveled, going on still toward the South. ^9

There was a famine in the land.  [[people/Abram|Abram]] went down into Egypt to live as a foreigner there, for the famine was severe in the land. ^10

It happened, when he had come near to enter Egypt, that he said to [[people/Sarai|Sarai]] his wife, "See now, I know that you are a beautiful woman to look at. ^11

It will happen, when the Egyptians will see you, that they will say, 'This is his wife.'  They will kill me, but they will save you alive. ^12

Please say that you are my sister, that it may be well with me for your sake, and that my soul may live because of you." ^13

It happened that when [[people/Abram|Abram]] had come into Egypt, the Egyptians saw that the woman was very beautiful. ^14

The princes of [[people/Pharaoh|Pharaoh]] saw her, and praised her to Pharaoh; and the woman was taken into Pharaoh's house. ^15

He dealt well with [[people/Abram|Abram]] for her sake.  He had sheep, oxen, male donkeys, male servants, female servants, female donkeys, and camels. ^16

Yahweh plagued [[people/Pharaoh|Pharaoh]] and his house with great plagues because of [[people/Sarai|Sarai]], [[people/Abram|Abram]]'s wife. ^17

[[people/Pharaoh|Pharaoh]] called [[people/Abram|Abram]] and said, "What is this that you have done to me?  Why didn't you tell me that she was your wife? ^18

Why did you say, 'She is my sister,' so that I took her to be my wife?  Now therefore, see your wife, take her, and go your way." ^19

[[people/Pharaoh|Pharaoh]] gave men charge concerning him, and they brought him on the way with his wife and all that he had. ^20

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