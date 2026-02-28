---
type: chapter
book: Esther 
book_id: 17 
chapter: 7
verses: 10
---
# Esther 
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
## Chapter 7
So the king and [[people/Haman|Haman]] came to banquet with Esther the queen. ^1

The king said again to [[people/Hadassah|Esther]] on the second day at the banquet of wine, "What is your petition, queen Esther?  It shall be granted you.  What is your request?  Even to the half of the kingdom it shall be performed." ^2

Then Esther the queen answered, "If I have found favor in your sight, O king, and if it please the king, let my life be given me at my petition, and my people at my request. ^3

For we are sold, I and my people, to be destroyed, to be slain, and to perish.  But if we had been sold for bondservants and bondmaids, I would have held my peace, although the adversary could not have compensated for the king's loss." ^4

Then [[people/Ahasuerus|King Ahasuerus]] said to Esther the queen, "Who is he, and where is he who dared presume in his heart to do so?" ^5

[[people/Hadassah|Esther]] said, "An adversary and an enemy, even this wicked [[people/Haman|Haman]]!"  Then Haman was afraid before the king and the queen. ^6

The king arose in his wrath from the banquet of wine and went into the palace garden.  [[people/Haman|Haman]] stood up to make request for his life to Esther the queen; for he saw that there was evil determined against him by the king. ^7

Then the king returned out of the palace garden into the place of the banquet of wine; and [[people/Haman|Haman]] had fallen on the couch where [[people/Hadassah|Esther]] was.  Then the king said, "Will he even assault the queen in front of me in the house?"  As the word went out of the king's mouth, they covered Haman's face. ^8

Then [[people/Harbona|Harbonah]], one of the eunuchs who were with the king said, "Behold, the gallows fifty cubits high, which [[people/Haman|Haman]] has made for [[people/Mordecai_2|Mordecai]], who spoke good for the king, is standing at Haman's house."  The king said, "Hang him on it!" ^9

So they hanged [[people/Haman|Haman]] on the gallows that he had prepared for [[people/Mordecai_2|Mordecai]].  Then was the king's wrath pacified. ^10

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