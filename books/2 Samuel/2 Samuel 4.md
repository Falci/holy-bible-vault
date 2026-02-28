---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 4
verses: 12
---
# 2 Samuel 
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
## Chapter 4
When [Ishbosheth], [[people/Saul|Saul]]'s son, heard that [[people/Abner|Abner]] was dead in Hebron, his hands became feeble, and all the Israelites were troubled. ^1

[Ishbosheth], [[people/Saul|Saul]]'s son, [had] two men who were captains of bands: the name of the one was [[people/Baanah|Baanah]], and the name of the other [[people/Rechab|Rechab]], the sons of [[people/Rimmon|Rimmon]] the Beerothite, of the children of Benjamin (for Beeroth also is reckoned to Benjamin: ^2

and the Beerothites fled to Gittaim, and have lived as foreigners there until this day). ^3

Now [[people/Jonathan_2|Jonathan]], [[people/Saul|Saul]]'s son, had a son who was lame of his feet. He was five years old when the news came of Saul and Jonathan out of Jezreel; and his nurse took him up, and fled: and it happened, as she made haste to flee, that he fell, and became lame.  His name was [[people/Mephibosheth|Mephibosheth]]. ^4

The sons of [[people/Rimmon|Rimmon]] the Beerothite, [[people/Rechab|Rechab]] and [[people/Baanah|Baanah]], went, and came about the heat of the day to the house of Ishbosheth, as he took his rest at noon. ^5

They came there into the midst of the house, as though they would have fetched wheat; and they struck him in the body: and [[people/Rechab|Rechab]] and [[people/Baanah|Baanah]] his brother escaped. ^6

Now when they came into the house, as he lay on his bed in his bedchamber, they struck him, and killed him, and beheaded him, and took his head, and went by the way of the Arabah all night. ^7

They brought the head of Ishbosheth to [[people/David|David]] to Hebron, and said to the king, Behold, the head of Ishbosheth, the son of [[people/Saul|Saul]], your enemy, who sought your life; and Yahweh has avenged my lord the king this day of Saul, and of his seed. ^8

[[people/David|David]] answered [[people/Rechab|Rechab]] and [[people/Baanah|Baanah]] his brother, the sons of [[people/Rimmon|Rimmon]] the Beerothite, and said to them, As Yahweh lives, who has redeemed my soul out of all adversity, ^9

when one told me, saying, Behold, [[people/Saul|Saul]] is dead, thinking to have brought good news, I took hold of him, and killed him in Ziklag, which was the reward I gave him for his news. ^10

How much more, when wicked men have slain a righteous person in his own house on his bed, shall I not now require his blood of your hand, and take you away from the earth? ^11

[[people/David|David]] commanded his young men, and they killed them, and cut off their hands and their feet, and hanged them up beside the pool in Hebron.  But they took the head of Ishbosheth, and buried it in the grave of [[people/Abner|Abner]] in Hebron. ^12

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