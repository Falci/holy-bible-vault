---
type: chapter
book: Esther 
book_id: 17 
chapter: 5
verses: 14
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
## Chapter 5
Now it happened on the third day that [[people/Hadassah|Esther]] put on her royal clothing, and stood in the inner court of the king's house, next to the king's house.  The king sat on his royal throne in the royal house, next to the entrance of the house. ^1

When the king saw [[people/Hadassah|Esther]] the queen standing in the court, she obtained favor in his sight; and the king held out to Esther the golden scepter that was in his hand. So Esther came near, and touched the top of the scepter. ^2

Then the king asked her, "What would you like, queen Esther?  What is your request?  It shall be given you even to the half of the kingdom." ^3

[[people/Hadassah|Esther]] said, "If it seems good to the king, let the king and [[people/Haman|Haman]] come today to the banquet that I have prepared for him." ^4

Then the king said, "Bring [[people/Haman|Haman]] quickly, so that it may be done as [[people/Hadassah|Esther]] has said."  So the king and Haman came to the banquet that Esther had prepared. ^5

The king said to [[people/Hadassah|Esther]] at the banquet of wine, "What is your petition?  It shall be granted you.  What is your request? Even to the half of the kingdom it shall be performed." ^6

Then [[people/Hadassah|Esther]] answered and said, "My petition and my request is this. ^7

If I have found favor in the sight of the king, and if it please the king to grant my petition and to perform my request, let the king and [[people/Haman|Haman]] come to the banquet that I will prepare for them, and I will do tomorrow as the king has said." ^8

Then [[people/Haman|Haman]] went out that day joyful and glad of heart, but when Haman saw [[people/Mordecai_2|Mordecai]] in the king's gate, that he didn't stand up nor move for him, he was filled with wrath against Mordecai. ^9

Nevertheless [[people/Haman|Haman]] restrained himself, and went home. There, he sent and called for his friends and [[people/Zeresh|Zeresh]] his wife. ^10

[[people/Haman|Haman]] recounted to them the glory of his riches, the multitude of his children, all the things in which the king had promoted him, and how he had advanced him above the princes and servants of the king. ^11

[[people/Haman|Haman]] also said, "Yes, Esther the queen let no man come in with the king to the banquet that she had prepared but myself; and tomorrow I am also invited by her together with the king. ^12

Yet all this avails me nothing, so long as I see [[people/Mordecai_2|Mordecai]] the Jew sitting at the king's gate." ^13

Then [[people/Zeresh|Zeresh]] his wife and all his friends said to him, "Let a gallows be made fifty cubits high, and in the morning speak to the king about hanging [[people/Mordecai_2|Mordecai]] on it. Then go in merrily with the king to the banquet." This pleased [[people/Haman|Haman]], so he had the gallows made. ^14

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