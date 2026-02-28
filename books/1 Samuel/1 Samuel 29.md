---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 29
verses: 11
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
## Chapter 29
Now the Philistines gathered together all their armies to Aphek: and the Israelites encamped by the spring which is in Jezreel. ^1

The lords of the Philistines passed on by hundreds, and by thousands; and [[people/David|David]] and his men passed on in the rearward with [[people/Achish|Achish]]. ^2

Then said the princes of the Philistines, What [do] these Hebrews [here]?  [[people/Achish|Achish]] said to the princes of the Philistines, Isn't this [[people/David|David]], the servant of [[people/Saul|Saul]] the king of Israel, who has been with me these days, or [rather] these years, and I have found no fault in him since he fell away [to me] to this day? ^3

But the princes of the Philistines were angry with him; and the princes of the Philistines said to him, Make the man return, that he may go back to his place where you have appointed him, and let him not go down with us to battle, lest in the battle he become an adversary to us: for with what should this [fellow] reconcile himself to his lord? should it not be with the heads of these men? ^4

Is not this [[people/David|David]], of whom they sang one to another in dances, saying, [[people/Saul|Saul]] has slain his thousands, David his ten thousands? ^5

Then [[people/Achish|Achish]] called [[people/David|David]], and said to him, As Yahweh lives, you have been upright, and your going out and your coming in with me in the army is good in my sight; for I have not found evil in you since the day of your coming to me to this day: nevertheless the lords don't favor you. ^6

Therefore now return, and go in peace, that you not displease the lords of the Philistines. ^7

[[people/David|David]] said to [[people/Achish|Achish]], But what have I done? and what have you found in your servant so long as I have been before you to this day, that I may not go and fight against the enemies of my lord the king? ^8

[[people/Achish|Achish]] answered [[people/David|David]], I know that you are good in my sight, as an angel of [[people/YHVH|God]]:  notwithstanding the princes of the Philistines have said, He shall not go up with us to the battle. ^9

Therefore now rise up early in the morning with the servants of your lord who have come with you; and as soon as you are up early in the morning, and have light, depart. ^10

So [[people/David|David]] rose up early, he and his men, to depart in the morning, to return into the land of the Philistines. The Philistines went up to Jezreel. ^11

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