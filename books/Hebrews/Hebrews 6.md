---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 6
verses: 20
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
## Chapter 6
Therefore leaving the doctrine of the first principles of [[people/YHVH|Christ]], let us press on to perfection--not laying again a foundation of repentance from dead works, of faith toward [[people/YHVH|God]], ^1

of the teaching of baptisms, of laying on of hands, of resurrection of the dead, and of eternal judgment. ^2

This will we do, if [[people/YHVH|God]] permits. ^3

For concerning those who were once enlightened and tasted of the heavenly gift, and were made partakers of the Holy Spirit, ^4

and tasted the good word of [[people/YHVH|God]], and the powers of the age to come, ^5

and then fell away, it is impossible to renew them again to repentance; seeing they crucify the [[people/YHVH|Son of God]] for themselves again, and put him to open shame. ^6

For the land which has drunk the rain that comes often on it, and brings forth a crop suitable for them for whose sake it is also tilled, receives blessing from [[people/YHVH|God]]; ^7

but if it bears thorns and thistles, it is rejected and near being cursed, whose end is to be burned. ^8

But, beloved, we are persuaded of better things for you, and things that accompany salvation, even though we speak like this. ^9

For [[people/YHVH|God]] is not unrighteous, so as to forget your work and the labor of love which you showed toward his name, in that you served the saints, and still do serve them. ^10

We desire that each one of you may show the same diligence to the fullness of hope even to the end, ^11

that you won't be sluggish, but imitators of those who through faith and patience inherited the promises. ^12

For when [[people/YHVH|God]] made a promise to [[people/Abram|Abraham]], since he could swear by none greater, he swore by himself, ^13

saying, "Surely blessing I will bless you, and multiplying I will multiply you."{Genesis 22:17} ^14

Thus, having patiently endured, he obtained the promise. ^15

For men indeed swear by a greater one, and in every dispute of theirs the oath is final for confirmation. ^16

In this way [[people/YHVH|God]], being determined to show more abundantly to the heirs of the promise the immutability of his counsel, interposed with an oath; ^17

that by two immutable things, in which it is impossible for [[people/YHVH|God]] to lie, we may have a strong encouragement, who have fled for refuge to take hold of the hope set before us. ^18

This hope we have as an anchor of the soul, a hope both sure and steadfast and entering into that which is within the veil; ^19

where as a forerunner [[people/YHVH|Jesus]] entered for us, having become a high priest forever after the order of [[people/Melchizedek|Melchizedek]]. ^20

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