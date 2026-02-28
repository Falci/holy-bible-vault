---
type: chapter
book: Titus 
book_id: 56 
chapter: 2
verses: 15
---
# Titus 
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
## Chapter 2
But say the things which fit sound doctrine, ^1

that older men should be temperate, sensible, sober minded, sound in faith, in love, and in patience: ^2

and that older women likewise be reverent in behavior, not slanderers nor enslaved to much wine, teachers of that which is good; ^3

that they may train the young women to love their husbands, to love their children, ^4

to be sober minded, chaste, workers at home, kind, being in subjection to their own husbands, that [[people/YHVH|God]]'s word may not be blasphemed. ^5

Likewise, exhort the younger men to be sober minded; ^6

in all things showing yourself an example of good works; in your teaching showing integrity, seriousness, incorruptibility, ^7

and soundness of speech that can't be condemned; that he who opposes you may be ashamed, having no evil thing to say about us. ^8

Exhort servants to be in subjection to their own masters, and to be well-pleasing in all things; not contradicting; ^9

not stealing, but showing all good fidelity; that they may adorn the doctrine of God, our Savior, in all things. ^10

For the grace of [[people/YHVH|God]] has appeared, bringing salvation to all men, ^11

instructing us to the intent that, denying ungodliness and worldly lusts, we would live soberly, righteously, and godly in this present world; ^12

looking for the blessed hope and appearing of the glory of our great God and Savior, Jesus Christ; ^13

who gave himself for us, that he might redeem us from all iniquity, and purify for himself a people for his own possession, zealous for good works. ^14

Say these things and exhort and reprove with all authority. Let no man despise you. ^15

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