---
type: chapter
book: James 
book_id: 59 
chapter: 3
verses: 18
---
# James 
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
Let not many of you be teachers, my brothers, knowing that we will receive heavier judgment. ^1

For in many things we all stumble.  If anyone doesn't stumble in word, the same is a perfect man, able to bridle the whole body also. ^2

Indeed, we put bits into the horses' mouths so that they may obey us, and we guide their whole body. ^3

Behold, the ships also, though they are so big and are driven by fierce winds, are yet guided by a very small rudder, wherever the pilot desires. ^4

So the tongue is also a little member, and boasts great things. See how a small fire can spread to a large forest! ^5

And the tongue is a fire.  The world of iniquity among our members is the tongue, which defiles the whole body, and sets on fire the course of nature, and is set on fire by Gehenna.{or, Hell} ^6

For every kind of animal, bird, creeping thing, and thing in the sea, is tamed, and has been tamed by mankind. ^7

But nobody can tame the tongue.  It is a restless evil, full of deadly poison. ^8

With it we bless our [[people/YHVH|God]] and [[people/YHVH|Father]], and with it we curse men, who are made in the image of God. ^9

Out of the same mouth comes forth blessing and cursing. My brothers, these things ought not to be so. ^10

Does a spring send out from the same opening fresh and bitter water? ^11

Can a fig tree, my brothers, yield olives, or a vine figs? Thus no spring yields both salt water and fresh water. ^12

Who is wise and understanding among you?  Let him show by his good conduct that his deeds are done in gentleness of wisdom. ^13

But if you have bitter jealousy and selfish ambition in your heart, don't boast and don't lie against the truth. ^14

This wisdom is not that which comes down from above, but is earthly, sensual, and demonic. ^15

For where jealousy and selfish ambition are, there is confusion and every evil deed. ^16

But the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality, and without hypocrisy. ^17

Now the fruit of righteousness is sown in peace by those who make peace. ^18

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