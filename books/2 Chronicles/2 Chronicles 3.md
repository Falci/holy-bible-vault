---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 3
verses: 17
---
# 2 Chronicles 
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
## Chapter 3
Then [[people/Solomon|Solomon]] began to build the house of Yahweh at Jerusalem on Mount Moriah, where [Yahweh] appeared to [[people/David|David]] his father, which he made ready in the place that David had appointed, in the threshing floor of [[people/Araunah|Ornan]] the Jebusite. ^1

He began to build in the second [day] of the second month, in the fourth year of his reign. ^2

Now these are the foundations which [[people/Solomon|Solomon]] laid for the building of the house of [[people/YHVH|God]].  The length by cubits after the first measure was sixty cubits, and the breadth twenty cubits. ^3

The porch that was before [the house], the length of it, according to the breadth of the house, was twenty cubits, and the height one hundred twenty; and he overlaid it within with pure gold. ^4

The greater house he made a ceiling with fir wood, which he overlaid with fine gold, and ornamented it with palm trees and chains. ^5

He garnished the house with precious stones for beauty: and the gold was gold of Parvaim. ^6

He overlaid also the house, the beams, the thresholds, and the walls of it, and the doors of it, with gold; and engraved cherubim on the walls. ^7

He made the most holy house:  the length of it, according to the breadth of the house, was twenty cubits, and the breadth of it twenty cubits; and he overlaid it with fine gold, amounting to six hundred talents. ^8

The weight of the nails was fifty shekels of gold. He overlaid the upper chambers with gold. ^9

In the most holy house he made two cherubim of image work; and they overlaid them with gold. ^10

The wings of the cherubim were twenty cubits long: the wing of the one [cherub] was five cubits, reaching to the wall of the house; and the other wing was [likewise] five cubits, reaching to the wing of the other cherub. ^11

The wing of the other cherub was five cubits, reaching to the wall of the house; and the other wing was five cubits [also], joining to the wing of the other cherub. ^12

The wings of these cherubim spread themselves forth twenty cubits: and they stood on their feet, and their faces were toward the house. ^13

He made the veil of blue, and purple, and crimson, and fine linen, and ornamented it with cherubim. ^14

Also he made before the house two pillars of thirty-five cubits high, and the capital that was on the top of each of them was five cubits. ^15

He made chains in the oracle, and put [them] on the tops of the pillars; and he made one hundred pomegranates, and put them on the chains. ^16

He set up the pillars before the temple, one on the right hand, and the other on the left; and called the name of that on the right hand Jachin, and the name of that on the left Boaz. ^17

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