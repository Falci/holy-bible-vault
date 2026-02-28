---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 9
verses: 11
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
## Chapter 9
Then he cried in my ears with a loud voice, saying, Cause you them that have charge over the city to draw near, every man with his destroying weapon in his hand. ^1

Behold, six men came from the way of the upper gate, which lies toward the north, every man with his slaughter weapon in his hand; and one man in the midst of them clothed in linen, with a writer's inkhorn by his side. They went in, and stood beside the bronze altar. ^2

The glory of the [[people/YHVH|God of Israel]] was gone up from the cherub, whereupon it was, to the threshold of the house: and he called to the man clothed in linen, who had the writer's inkhorn by his side. ^3

Yahweh said to him, Go through the midst of the city, through the midst of Jerusalem, and set a mark on the foreheads of the men that sigh and that cry over all the abominations that are done in the midst of it. ^4

To the others he said in my hearing, Go you through the city after him, and strike:  don't let your eye spare, neither have you pity; ^5

kill utterly the old man, the young man and the virgin, and little children and women; but don't come near any man on whom is the mark:  and begin at my sanctuary. Then they began at the old men that were before the house. ^6

He said to them, Defile the house, and fill the courts with the slain:  go you forth.  They went forth, and struck in the city. ^7

It happened, while they were smiting, and I was left, that I fell on my face, and cried, and said, Ah Lord Yahweh! will you destroy all the residue of Israel in your pouring out of your wrath on Jerusalem? ^8

Then said he to me, The iniquity of the house of [[people/Jacob|Israel]] and [[people/Judah|Judah]] is exceedingly great, and the land is full of blood, and the city full of perversion:  for they say, Yahweh has forsaken the land, and Yahweh doesn't see. ^9

As for me also, my eye shall not spare, neither will I have pity, but I will bring their way on their head. ^10

Behold, the man clothed in linen, who had the inkhorn by his side, reported the matter, saying, I have done as you have commanded me. ^11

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