---
type: chapter
book: 1 Peter 
book_id: 60 
chapter: 5
verses: 14
---
# 1 Peter 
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
I exhort the elders among you, as a fellow elder, and a witness of the sufferings of [[people/YHVH|Christ]], and who will also share in the glory that will be revealed. ^1

Shepherd the flock of [[people/YHVH|God]] which is among you, exercising the oversight, not under compulsion, but voluntarily, not for dishonest gain, but willingly; ^2

neither as lording it over the charge allotted to you, but making yourselves examples to the flock. ^3

When the chief Shepherd is revealed, you will receive the crown of glory that doesn't fade away. ^4

Likewise, you younger ones, be subject to the elder. Yes, all of you gird yourselves with humility, to subject yourselves to one another; for "[[people/YHVH|God]] resists the proud, but gives grace to the humble."{Proverbs 3:34} ^5

Humble yourselves therefore under the mighty hand of [[people/YHVH|God]], that he may exalt you in due time; ^6

casting all your worries on him, because he cares for you. ^7

Be sober and self-controlled. Be watchful.  Your adversary the devil, walks around like a roaring lion, seeking whom he may devour. ^8

Withstand him steadfast in your faith, knowing that your brothers who are in the world are undergoing the same sufferings. ^9

But may the [[people/YHVH|God]] of all grace, who called you to his eternal glory by [[people/YHVH|Christ]] Jesus, after you have suffered a little while, perfect, establish, strengthen, and settle you. ^10

To him be the glory and the power forever and ever.  Amen. ^11

Through [[people/Silas|Silvanus]], our faithful brother, as I consider him, I have written to you briefly, exhorting, and testifying that this is the true grace of [[people/YHVH|God]] in which you stand. ^12

She who is in Babylon, chosen together with you, greets you; and so does [[people/John_5|Mark]], my son. ^13

Greet one another with a kiss of love.  Peace be to you all who are in [[people/YHVH|Christ]] Jesus.  Amen. ^14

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