---
type: chapter
book: Esther 
book_id: 17 
chapter: 8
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
## Chapter 8
On that day, [[people/Ahasuerus|King Ahasuerus]] gave the house of [[people/Haman|Haman]], the Jews' enemy, to [[people/Hadassah|Esther]] the queen.  [[people/Mordecai_2|Mordecai]] came before the king; for Esther had told what he was to her. ^1

The king took off his ring, which he had taken from [[people/Haman|Haman]], and gave it to [[people/Mordecai_2|Mordecai]].  [[people/Hadassah|Esther]] set Mordecai over the house of Haman. ^2

[[people/Hadassah|Esther]] spoke yet again before the king, and fell down at his feet, and begged him with tears to put away the mischief of [[people/Haman|Haman]] the Agagite, and his device that he had devised against the Jews. ^3

Then the king held out to [[people/Hadassah|Esther]] the golden scepter. So Esther arose, and stood before the king. ^4

She said, "If it pleases the king, and if I have found favor in his sight, and the thing seem right to the king, and I am pleasing in his eyes, let it be written to reverse the letters devised by [[people/Haman|Haman]], the son of [[people/Hammedatha|Hammedatha]] the Agagite, which he wrote to destroy the Jews who are in all the king's provinces. ^5

For how can I endure to see the evil that would come to my people? How can I endure to see the destruction of my relatives?" ^6

Then [[people/Ahasuerus|King Ahasuerus]] said to [[people/Hadassah|Esther]] the queen and to [[people/Mordecai_2|Mordecai]] the Jew, "See, I have given Esther the house of [[people/Haman|Haman]], and him they have hanged on the gallows, because he laid his hand on the Jews. ^7

Write also to the Jews, as it pleases you, in the king's name, and seal it with the king's ring; for the writing which is written in the king's name, and sealed with the king's ring, may not be reversed by any man." ^8

Then the king's scribes were called at that time, in the third month Sivan, on the twenty-third day of the month; and it was written according to all that [[people/Mordecai_2|Mordecai]] commanded to the Jews, and to the satraps, and the governors and princes of the provinces which are from India to Ethiopia, one hundred twenty-seven provinces, to every province according to its writing, and to every people in their language, and to the Jews in their writing, and in their language. ^9

He wrote in the name of [[people/Ahasuerus|King Ahasuerus]], and sealed it with the king's ring, and sent letters by courier on horseback, riding on royal horses that were bread from swift steeds. ^10

In those letters, the king granted the Jews who were in every city to gather themselves together, and to defend their life, to destroy, to kill, and to cause to perish, all the power of the people and province that would assault them, their little ones and women, and to plunder their possessions, ^11

on one day in all the provinces of [[people/Ahasuerus|King Ahasuerus]], on the thirteenth day of the twelfth month, which is the month Adar. ^12

A copy of the letter, that the decree should be given out in every province, was published to all the peoples, that the Jews should be ready for that day to avenge themselves on their enemies. ^13

So the couriers who rode on royal horses went out, hastened and pressed on by the king's commandment. The decree was given out in the citadel of Susa. ^14

[[people/Mordecai_2|Mordecai]] went out of the presence of the king in royal clothing of blue and white, and with a great crown of gold, and with a robe of fine linen and purple; and the city of Susa shouted and was glad. ^15

The Jews had light, gladness, joy, and honor. ^16

In every province, and in every city, wherever the king's commandment and his decree came, the Jews had gladness, joy, a feast, and a good day.  Many from among the peoples of the land became Jews; for the fear of the Jews was fallen on them. ^17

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