---
type: chapter
book: Ecclesiastes 
book_id: 21 
chapter: 12
verses: 14
---
# Ecclesiastes 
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
Remember also your [[people/YHVH|Creator]] in the days of your youth, before the evil days come, and the years draw near, when you will say, "I have no pleasure in them;" ^1

Before the sun, the light, the moon, and the stars are darkened, and the clouds return after the rain; ^2

in the day when the keepers of the house shall tremble, and the strong men shall bow themselves, and the grinders cease because they are few, and those who look out of the windows are darkened, ^3

and the doors shall be shut in the street; when the sound of the grinding is low, and one shall rise up at the voice of a bird, and all the daughters of music shall be brought low; ^4

yes, they shall be afraid of heights, and terrors will be in the way; and the almond tree shall blossom, and the grasshopper shall be a burden, and desire shall fail; because man goes to his everlasting home, and the mourners go about the streets: ^5

before the silver cord is severed, or the golden bowl is broken, or the pitcher is broken at the spring, or the wheel broken at the cistern, ^6

and the dust returns to the earth as it was, and the spirit returns to [[people/YHVH|God]] who gave it. ^7

Vanity of vanities, says the [[people/Solomon|Preacher]].  All is vanity! ^8

Further, because the [[people/Solomon|Preacher]] was wise, he still taught the people knowledge.  Yes, he pondered, sought out, and set in order many proverbs. ^9

The [[people/Solomon|Preacher]] sought to find out acceptable words, and that which was written blamelessly, words of truth. ^10

The words of the wise are like goads; and like nails well fastened are words from the masters of assemblies, which are given from one shepherd. ^11

Furthermore, my son, be admonished:  of making many books there is no end; and much study is a weariness of the flesh. ^12

This is the end of the matter.  All has been heard. Fear [[people/YHVH|God]], and keep his commandments; for this is the whole duty of man. ^13

For [[people/YHVH|God]] will bring every work into judgment, with every hidden thing, whether it is good, or whether it is evil. ^14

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