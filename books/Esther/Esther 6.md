---
type: chapter
book: Esther 
book_id: 17 
chapter: 6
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
## Chapter 6
On that night, the king couldn't sleep.  He commanded the book of records of the chronicles to be brought, and they were read to the king. ^1

It was found written that [[people/Mordecai_2|Mordecai]] had told of [[people/Bigthan|Bigthana]] and [[people/Teresh|Teresh]], two of the king's eunuchs, who were doorkeepers, who had tried to lay hands on the [[people/Ahasuerus|King Ahasuerus]]. ^2

The king said, "What honor and dignity has been bestowed on [[people/Mordecai_2|Mordecai]] for this?"  Then the king's servants who attended him said, "Nothing has been done for him." ^3

The king said, "Who is in the court?"  Now [[people/Haman|Haman]] had come into the outer court of the king's house, to speak to the king about hanging [[people/Mordecai_2|Mordecai]] on the gallows that he had prepared for him. ^4

The king's servants said to him, "Behold, [[people/Haman|Haman]] stands in the court." The king said, "Let him come in." ^5

So [[people/Haman|Haman]] came in.  The king said to him, "What shall be done to the man whom the king delights to honor?" Now Haman said in his heart, "Who would the king delight to honor more than myself?" ^6

[[people/Haman|Haman]] said to the king, "For the man whom the king delights to honor, ^7

let royal clothing be brought which the king uses to wear, and the horse that the king rides on, and on the head of which a crown royal is set. ^8

Let the clothing and the horse be delivered to the hand of one of the king's most noble princes, that they may array the man whom the king delights to honor with them, and have him ride on horseback through the city square, and proclaim before him, 'Thus shall it be done to the man whom the king delights to honor!'" ^9

Then the king said to [[people/Haman|Haman]], "Hurry and take the clothing and the horse, as you have said, and do this for [[people/Mordecai_2|Mordecai]] the Jew, who sits at the king's gate.  Let nothing fail of all that you have spoken." ^10

Then [[people/Haman|Haman]] took the clothing and the horse, and arrayed [[people/Mordecai_2|Mordecai]], and had him ride through the city square, and proclaimed before him, "Thus shall it be done to the man whom the king delights to honor!" ^11

[[people/Mordecai_2|Mordecai]] came back to the king's gate, but [[people/Haman|Haman]] hurried to his house, mourning and having his head covered. ^12

[[people/Haman|Haman]] recounted to [[people/Zeresh|Zeresh]] his wife and all his friends everything that had happened to him.  Then his wise men and Zeresh his wife said to him, "If [[people/Mordecai_2|Mordecai]], before whom you have begun to fall, is of Jewish descent, you will not prevail against him, but you will surely fall before him." ^13

While they were yet talking with him, the king's eunuchs came, and hurried to bring [[people/Haman|Haman]] to the banquet that [[people/Hadassah|Esther]] had prepared. ^14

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