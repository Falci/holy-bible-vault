---
type: chapter
book: Esther 
book_id: 17 
chapter: 3
verses: 15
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
## Chapter 3
After these things [[people/Ahasuerus|King Ahasuerus]] promoted [[people/Haman|Haman]] the son of [[people/Hammedatha|Hammedatha]] the Agagite, and advanced him, and set his seat above all the princes who were with him. ^1

All the king's servants who were in the king's gate bowed down, and paid homage to [[people/Haman|Haman]]; for the king had so commanded concerning him.  But [[people/Mordecai_2|Mordecai]] didn't bow down or pay him homage. ^2

Then the king's servants, who were in the king's gate, said to [[people/Mordecai_2|Mordecai]], "Why do you disobey the king's commandment?" ^3

Now it came to pass, when they spoke daily to him, and he didn't listen to them, that they told [[people/Haman|Haman]], to see whether [[people/Mordecai_2|Mordecai]]'s reason would stand; for he had told them that he was a Jew. ^4

When [[people/Haman|Haman]] saw that [[people/Mordecai_2|Mordecai]] didn't bow down, nor pay him homage, Haman was full of wrath. ^5

But he scorned the thought of laying hands on [[people/Mordecai_2|Mordecai]] alone, for they had made known to him Mordecai's people. Therefore [[people/Haman|Haman]] sought to destroy all the Jews who were throughout the whole kingdom of [[people/Ahasuerus|Ahasuerus]], even the Mordecai's people. ^6

In the first month, which is the month Nisan, in the twelfth year of [[people/Ahasuerus|King Ahasuerus]], they cast Pur, that is, the lot, before [[people/Haman|Haman]] from day to day, and from month to month, and chose the twelfth month, which is the month Adar. ^7

[[people/Haman|Haman]] said to [[people/Ahasuerus|King Ahasuerus]], "There is a certain people scattered abroad and dispersed among the peoples in all the provinces of your kingdom, and their laws are different than other people's. They don't keep the king's laws. Therefore it is not for the king's profit to allow them to remain. ^8

If it pleases the king, let it be written that they be destroyed; and I will pay ten thousand talents of silver into the hands of those who are in charge of the king's business, to bring it into the king's treasuries." ^9

The king took his ring from his hand, and gave it to [[people/Haman|Haman]] the son of [[people/Hammedatha|Hammedatha]] the Agagite, the Jews' enemy. ^10

The king said to [[people/Haman|Haman]], "The silver is given to you, the people also, to do with them as it seems good to you." ^11

Then the king's scribes were called in on the first month, on the thirteenth day of the month; and all that [[people/Haman|Haman]] commanded was written to the king's satraps, and to the governors who were over every province, and to the princes of every people, to every province according its writing, and to every people in their language.  It was written in the name of [[people/Ahasuerus|King Ahasuerus]], and it was sealed with the king's ring. ^12

Letters were sent by couriers into all the king's provinces, to destroy, to kill, and to cause to perish, all Jews, both young and old, little children and women, in one day, even on the thirteenth day of the twelfth month, which is the month Adar, and to plunder their possessions. ^13

A copy of the letter, that the decree should be given out in every province, was published to all the peoples, that they should be ready against that day. ^14

The couriers went forth in haste by the king's commandment, and the decree was given out in the citadel of Susa. The king and [[people/Haman|Haman]] sat down to drink; but the city of Shushan was perplexed. ^15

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