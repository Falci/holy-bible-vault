---
type: chapter
book: Esther 
book_id: 17 
chapter: 4
verses: 17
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
## Chapter 4
Now when [[people/Mordecai_2|Mordecai]] found out all that was done, Mordecai tore his clothes, and put on sackcloth with ashes, and went out into the midst of the city, and wailed loudly and a bitterly. ^1

He came even before the king's gate, for no one is allowed inside the king's gate clothed with sackcloth. ^2

In every province, wherever the king's commandment and his decree came, there was great mourning among the Jews, and fasting, and weeping, and wailing; and many lay in sackcloth and ashes. ^3

[[people/Hadassah|Esther]]'s maidens and her eunuchs came and told her this, and the queen was exceedingly grieved.  She sent clothing to [[people/Mordecai_2|Mordecai]], to replace his sackcloth; but he didn't receive it. ^4

Then [[people/Hadassah|Esther]] called for [[people/Hathach|Hathach]], one of the king's eunuchs, whom he had appointed to attend her, and commanded him to go to [[people/Mordecai_2|Mordecai]], to find out what this was, and why it was. ^5

So [[people/Hathach|Hathach]] went out to [[people/Mordecai_2|Mordecai]], to city square which was before the king's gate. ^6

[[people/Mordecai_2|Mordecai]] told him of all that had happened to him, and the exact sum of the money that [[people/Haman|Haman]] had promised to pay to the king's treasuries for the destruction of the Jews. ^7

He also gave him the copy of the writing of the decree that was given out in Shushan to destroy them, to show it to [[people/Hadassah|Esther]], and to declare it to her, and to urge her to go in to the king, to make supplication to him, and to make request before him, for her people. ^8

[[people/Hathach|Hathach]] came and told [[people/Hadassah|Esther]] the words of [[people/Mordecai_2|Mordecai]]. ^9

Then [[people/Hadassah|Esther]] spoke to [[people/Hathach|Hathach]], and gave him a message to [[people/Mordecai_2|Mordecai]]: ^10

"All the king's servants, and the people of the king's provinces, know, that whoever, whether man or woman, comes to the king into the inner court without being called, there is one law for him, that he be put to death, except those to whom the king might hold out the golden scepter, that he may live. I have not been called to come in to the king these thirty days." ^11

They told to [[people/Mordecai_2|Mordecai]] [[people/Hadassah|Esther]]'s words. ^12

Then [[people/Mordecai_2|Mordecai]] asked them return answer to [[people/Hadassah|Esther]], "Don't think to yourself that you will escape in the king's house any more than all the Jews. ^13

For if you remain silent now, then relief and deliverance will come to the Jews from another place, but you and your father's house will perish.  Who knows if you haven't come to the kingdom for such a time as this?" ^14

Then [[people/Hadassah|Esther]] asked them to answer [[people/Mordecai_2|Mordecai]], ^15

"Go, gather together all the Jews who are present in Shushan, and fast for me, and neither eat nor drink three days, night or day.  I and my maidens will also fast the same way. Then I will go in to the king, which is against the law; and if I perish, I perish." ^16

So [[people/Mordecai_2|Mordecai]] went his way, and did according to all that [[people/Hadassah|Esther]] had commanded him. ^17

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