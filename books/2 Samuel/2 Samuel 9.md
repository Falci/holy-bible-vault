---
type: chapter
book: 2 Samuel 
book_id: 10 
chapter: 9
verses: 13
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
## Chapter 9
[[people/David|David]] said, Is there yet any who is left of the house of [[people/Saul|Saul]], that I may show him kindness for [[people/Jonathan_2|Jonathan]]'s sake? ^1

There was of the house of [[people/Saul|Saul]] a servant whose name was [[people/Ziba|Ziba]], and they called him to [[people/David|David]]; and the king said to him, Are you Ziba?  He said, Your servant is he. ^2

The king said, Is there not yet any of the house of [[people/Saul|Saul]], that I may show the kindness of [[people/YHVH|God]] to him?  [[people/Ziba|Ziba]] said to the king, [[people/Jonathan_2|Jonathan]] has yet a son, who is lame of his feet. ^3

The king said to him, Where is he?  [[people/Ziba|Ziba]] said to the king, Behold, he is in the house of [[people/Machir_2|Machir]] the son of [[people/Ammiel_2|Ammiel]], in Lo Debar. ^4

Then king David sent, and fetched him out of the house of [[people/Machir_2|Machir]] the son of [[people/Ammiel_2|Ammiel]], from Lo Debar. ^5

[[people/Mephibosheth|Mephibosheth]], the son of [[people/Jonathan_2|Jonathan]], the son of [[people/Saul|Saul]], came to [[people/David|David]], and fell on his face, and did obeisance. David said, Mephibosheth.  He answered, Behold, your servant! ^6

[[people/David|David]] said to him, "Don't be afraid of him; for I will surely show you kindness for [[people/Jonathan_2|Jonathan]] your father's sake, and will restore you all the land of [[people/Saul|Saul]] your father; and you shall eat bread at my table continually." ^7

He did obeisance, and said, "What is your servant, that you should look on such a dead dog as I am?" ^8

Then the king called to [[people/Ziba|Ziba]], [[people/Saul|Saul]]'s servant, and said to him, "All that pertained to Saul and to all his house have I given to your master's son. ^9

You shall till the land for him, you, and your sons, and your servants; and you shall bring in [the fruits], that your master's son may have bread to eat:  but [[people/Mephibosheth|Mephibosheth]] your master's son shall eat bread always at my table." Now [[people/Ziba|Ziba]] had fifteen sons and twenty servants. ^10

Then said [[people/Ziba|Ziba]] to the king, According to all that my lord the king commands his servant, so shall your servant do. As for [[people/Mephibosheth|Mephibosheth]], [said the king], he shall eat at my table, as one of the king's sons. ^11

[[people/Mephibosheth|Mephibosheth]] had a young son, whose name was [[people/Mica|Mica]]. All that lived in the house of [[people/Ziba|Ziba]] were servants to Mephibosheth. ^12

So [[people/Mephibosheth|Mephibosheth]] lived in Jerusalem; for he ate continually at the king's table.  He was lame in both his feet. ^13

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