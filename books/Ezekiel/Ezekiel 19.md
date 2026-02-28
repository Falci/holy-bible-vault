---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 19
verses: 14
---
# Ezekiel 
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
## Chapter 19
Moreover, take up a lamentation for the princes of Israel, ^1

and say, What was your mother?  A lioness:  she couched among lions, in the midst of the young lions she nourished her cubs. ^2

She brought up one of her cubs:  he became a young lion, and he learned to catch the prey; he devoured men. ^3

The nations also heard of him; he was taken in their pit; and they brought him with hooks to the land of Egypt. ^4

Now when she saw that she had waited, and her hope was lost, then she took another of her cubs, and made him a young lion. ^5

He went up and down among the lions; he became a young lion, and he learned to catch the prey; he devoured men. ^6

He knew their palaces, and laid waste their cities; and the land was desolate, and the fullness of it, because of the noise of his roaring. ^7

Then the nations set against him on every side from the provinces; and they spread their net over him; he was taken in their pit. ^8

They put him in a cage with hooks, and brought him to the king of Babylon; they brought him into strongholds, that his voice should no more be heard on the mountains of Israel. ^9

Your mother was like a vine, in your blood, planted by the waters: it was fruitful and full of branches by reason of many waters. ^10

It had strong rods for the scepters of those who bore rule, and their stature was exalted among the thick boughs, and they were seen in their height with the multitude of their branches. ^11

But it was plucked up in fury, it was cast down to the ground, and the east wind dried up its fruit:  its strong rods were broken off and withered; the fire consumed them. ^12

Now it is planted in the wilderness, in a dry and thirsty land. ^13

Fire is gone out of the rods of its branches, it has devoured its fruit, so that there is in it no strong rod to be a scepter to rule.  This is a lamentation, and shall be for a lamentation. ^14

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