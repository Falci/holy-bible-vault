---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 5
verses: 12
---
# 1 Samuel 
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
Now the Philistines had taken the ark of [[people/YHVH|God]], and they brought it from Ebenezer to Ashdod. ^1

The Philistines took the ark of [[people/YHVH|God]], and brought it into the house of Dagon, and set it by Dagon. ^2

When they of Ashdod arose early on the next day, behold, Dagon was fallen on his face to the ground before the ark of Yahweh. They took Dagon, and set him in his place again. ^3

When they arose early on the next day morning, behold, Dagon was fallen on his face to the ground before the ark of Yahweh; and the head of Dagon and both the palms of his hands [lay] cut off on the threshold; only [the stump of] Dagon was left to him. ^4

Therefore neither the priests of Dagon, nor any who come into Dagon's house, tread on the threshold of Dagon in Ashdod, to this day. ^5

But the hand of Yahweh was heavy on them of Ashdod, and he destroyed them, and struck them with tumors, even Ashdod and the borders of it. ^6

When the men of Ashdod saw that it was so, they said, The ark of the [[people/YHVH|God of Israel]] shall not abide with us; for his hand is sore on us, and on Dagon our god. ^7

They sent therefore and gathered all the lords of the Philistines to them, and said, What shall we do with the ark of the [[people/YHVH|God of Israel]]?  They answered, Let the ark of the God of Israel be carried about to Gath.  They carried the ark of the God of Israel [there]. ^8

It was so, that after they had carried it about, the hand of Yahweh was against the city with a very great confusion: and he struck the men of the city, both small and great; and tumors broke out on them. ^9

So they sent the ark of [[people/YHVH|God]] to Ekron.  It happened, as the ark of God came to Ekron, that the Ekronites cried out, saying, They have brought about the ark of the [[people/YHVH|God of Israel]] to us, to kill us and our people. ^10

They sent therefore and gathered together all the lords of the Philistines, and they said, Send away the ark of the [[people/YHVH|God]] of Israel, and let it go again to its own place, that it not kill us and our people.  For there was a deadly confusion throughout all the city; the hand of God was very heavy there. ^11

The men who didn't die were struck with the tumors; and the cry of the city went up to heaven. ^12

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