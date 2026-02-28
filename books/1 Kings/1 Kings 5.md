---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 5
verses: 18
---
# 1 Kings 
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
## Chapter 5
[[people/Hiram|Hiram]] king of Tyre sent his servants to [[people/Solomon|Solomon]]; for he had heard that they had anointed him king in the room of his father: for Hiram was ever a lover of [[people/David|David]]. ^1

[[people/Solomon|Solomon]] sent to [[people/Hiram|Hiram]], saying, ^2

You know how that [[people/David|David]] my father could not build a house for the name of Yahweh his God for the wars which were about him on every side, until Yahweh put them under the soles of his feet. ^3

But now Yahweh my God has given me rest on every side; there is neither adversary, nor evil occurrence. ^4

Behold, I purpose to build a house for the name of Yahweh my God, as Yahweh spoke to [[people/David|David]] my father, saying, Your son, whom I will set on your throne in your room, he shall build the house for my name. ^5

Now therefore command you that they cut me cedar trees out of Lebanon; and my servants shall be with your servants; and I will give you hire for your servants according to all that you shall say: for you know that there is not among us any who knows how to cut timber like the Sidonians. ^6

It happened, when [[people/Hiram|Hiram]] heard the words of [[people/Solomon|Solomon]], that he rejoiced greatly, and said, Blessed be Yahweh this day, who has given to [[people/David|David]] a wise son over this great people. ^7

[[people/Hiram|Hiram]] sent to [[people/Solomon|Solomon]], saying, I have heard [the message] which you have sent to me:  I will do all your desire concerning timber of cedar, and concerning timber of fir. ^8

My servants shall bring them down from Lebanon to the sea; and I will make them into rafts to go by sea to the place that you shall appoint me, and will cause them to be broken up there, and you shall receive them; and you shall accomplish my desire, in giving food for my household. ^9

So [[people/Hiram|Hiram]] gave [[people/Solomon|Solomon]] timber of cedar and timber of fir according to all his desire. ^10

[[people/Solomon|Solomon]] gave [[people/Hiram|Hiram]] twenty thousand measures of wheat for food to his household, and twenty measures of pure oil: thus gave Solomon to Hiram year by year. ^11

Yahweh gave [[people/Solomon|Solomon]] wisdom, as he promised him; and there was peace between [[people/Hiram|Hiram]] and Solomon; and they two made a league together. ^12

[[people/Solomon|King Solomon]] raised a levy out of all Israel; and the levy was thirty thousand men. ^13

He sent them to Lebanon, ten thousand a month by courses; a month they were in Lebanon, and two months at home; and [[people/Adoniram|Adoniram]] was over the men subject to forced labor. ^14

[[people/Solomon|Solomon]] had seventy thousand who bore burdens, and eighty thousand who were stone cutters in the mountains; ^15

besides [[people/Solomon|Solomon]]'s chief officers who were over the work, three thousand and three hundred, who bore rule over the people who labored in the work. ^16

The king commanded, and they hewed out great stones, costly stones, to lay the foundation of the house with worked stone. ^17

[[people/Solomon|Solomon]]'s builders and [[people/Hiram|Hiram]]'s builders and the Gebalites did fashion them, and prepared the timber and the stones to build the house. ^18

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