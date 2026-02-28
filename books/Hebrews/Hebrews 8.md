---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 8
verses: 13
---
# Hebrews 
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
Now in the things which we are saying, the main point is this. We have such a high priest, who sat down on the right hand of the throne of the Majesty in the heavens, ^1

a servant of the sanctuary, and of the true tabernacle, which the Lord pitched, not man. ^2

For every high priest is appointed to offer both gifts and sacrifices.  Therefore it is necessary that this high priest also have something to offer. ^3

For if he were on earth, he would not be a priest at all, seeing there are priests who offer the gifts according to the law; ^4

who serve a copy and shadow of the heavenly things, even as [[people/Moses|Moses]] was warned by God when he was about to make the tabernacle, for he said, "See, you shall make everything according to the pattern that was shown to you on the mountain."{Exodus 25:40} ^5

But now he has obtained a more excellent ministry, by so much as he is also the mediator of a better covenant, which on better promises has been given as law. ^6

For if that first covenant had been faultless, then no place would have been sought for a second. ^7

For finding fault with them, he said, "Behold, the days come," says the Lord, "that I will make a new covenant with the house of [[people/Jacob|Israel]] and with the house of [[people/Judah|Judah]]; ^8

not according to the covenant that I made with their fathers, in the day that I took them by the hand to lead them out of the land of Egypt; for they didn't continue in my covenant, and I disregarded them," says the Lord. ^9

"For this is the covenant that I will make with the house of [[people/Jacob|Israel]]. After those days," says the Lord; "I will put my laws into their mind, I will also write them on their heart. I will be their [[people/YHVH|God]], and they will be my people. ^10

They will not teach every man his fellow citizen,{TR reads "neighbor" instead of "fellow citizen"} and every man his brother, saying, 'Know the Lord,' for all will know me, from the least of them to the greatest of them. ^11

For I will be merciful to their unrighteousness.  I will remember their sins and lawless deeds no more."{Jeremiah 31:31-34} ^12

In that he says, "A new covenant," he has made the first old. But that which is becoming old and grows aged is near to vanishing away. ^13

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