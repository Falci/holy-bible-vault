---
type: chapter
book: Esther 
book_id: 17 
chapter: 9
verses: 32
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
## Chapter 9
Now in the twelfth month, which is the month Adar, on the thirteenth day of the month, when the king's commandment and his decree drew near to be put in execution, on the day that the enemies of the Jews hoped to conquer them, (but it was turned out the opposite happened, that the Jews conquered those who hated them), ^1

the Jews gathered themselves together in their cities throughout all the provinces of the [[people/Ahasuerus|King Ahasuerus]], to lay hands on those who wanted to harm them.  No one could withstand them, because the fear of them had fallen on all the people. ^2

All the princes of the provinces, the satraps, the governors, and those who did the king's business helped the Jews, because the fear of [[people/Mordecai_2|Mordecai]] had fallen on them. ^3

For [[people/Mordecai_2|Mordecai]] was great in the king's house, and his fame went out throughout all the provinces; for the man Mordecai grew greater and greater. ^4

The Jews struck all their enemies with the stroke of the sword, and with slaughter and destruction, and did what they wanted to those who hated them. ^5

In the citadel of Susa, the Jews killed and destroyed five hundred men. ^6

They killed [[people/Parshandatha|Parshandatha]], [[people/Dalphon|Dalphon]], [[people/Aspatha|Aspatha]], ^7

[[people/Poratha|Poratha]], [[people/Adalia|Adalia]], [[people/Aridatha|Aridatha]], ^8

[[people/Parmashta|Parmashta]], [[people/Arisai|Arisai]], [[people/Aridai|Aridai]], and [[people/Vaizatha|Vaizatha]], ^9

the ten sons of [[people/Haman|Haman]] the son of [[people/Hammedatha|Hammedatha]], the Jew's enemy, but they didn't lay their hand on the plunder. ^10

On that day, the number of those who were slain in the citadel of Susa was brought before the king. ^11

The king said to Esther the queen, "The Jews have slain and destroyed five hundred men in the citadel of Susa, including the ten sons of [[people/Haman|Haman]]; what then have they done in the rest of the king's provinces!  Now what is your petition? It shall be granted you.  What is your further request? It shall be done." ^12

Then [[people/Hadassah|Esther]] said, "If it pleases the king, let it be granted to the Jews who are in Shushan to do tomorrow also according to this day's decree, and let [[people/Haman|Haman]]'s ten sons be hanged on the gallows." ^13

The king commanded this to be done.  A decree was given out in Shushan; and they hanged [[people/Haman|Haman]]'s ten sons. ^14

The Jews who were in Shushan gathered themselves together on the fourteenth day also of the month Adar, and killed three hundred men in Shushan; but they didn't lay their hand on the spoil. ^15

The other Jews who were in the king's provinces gathered themselves together, defended their lives, had rest from their enemies, and killed seventy-five thousand of those who hated them; but they didn't lay their hand on the plunder. ^16

This was done on the thirteenth day of the month Adar; and on the fourteenth day of that month they rested and made it a day of feasting and gladness. ^17

But the Jews who were in Shushan assembled together on the thirteenth and on the fourteenth days of the month; and on the fifteenth day of that month, they rested, and made it a day of feasting and gladness. ^18

Therefore the Jews of the villages, who live in the unwalled towns, make the fourteenth day of the month Adar a day of gladness and feasting, a good day, and a day of sending presents of food to one another. ^19

[[people/Mordecai_2|Mordecai]] wrote these things, and sent letters to all the Jews who were in all the provinces of the king Ahasuerus, both near and far, ^20

to enjoin them that they should keep the fourteenth and fifteenth days of the month Adar yearly, ^21

as the days in which the Jews had rest from their enemies, and the month which was turned to them from sorrow to gladness, and from mourning into a good day; that they should make them days of feasting and gladness, and of sending presents of food to one another, and gifts to the needy. ^22

The Jews accepted the custom that they had begun, as [[people/Mordecai_2|Mordecai]] had written to them; ^23

because [[people/Haman|Haman]] the son of [[people/Hammedatha|Hammedatha]], the Agagite, the enemy of all the Jews, had plotted against the Jews to destroy them, and had cast "Pur," that is the lot, to consume them, and to destroy them; ^24

but when this became known to the king, he commanded by letters that his wicked device, which he had devised against the Jews, should return on his own head, and that he and his sons should be hanged on the gallows. ^25

Therefore they called these days "Purim,{Purim is the Hebrew plural for pur, which means lot.}" from the word "Pur." Therefore because of all the words of this letter, and of that which they had seen concerning this matter, and that which had come to them, ^26

the Jews established, and imposed on themselves, and on their descendants, and on all those who joined themselves to them, so that it should not fail, that they would keep these two days according to what was written, and according to its appointed time, every year; ^27

and that these days should be remembered and kept throughout every generation, every family, every province, and every city; and that these days of Purim should not fail from among the Jews, nor the memory of them perish from their seed. ^28

Then Esther the queen, the daughter of [[people/Abihail_5|Abihail]], and [[people/Mordecai_2|Mordecai]] the Jew, wrote with all authority to confirm this second letter of Purim. ^29

He sent letters to all the Jews, to the hundred twenty-seven provinces of the kingdom of [[people/Ahasuerus|Ahasuerus]], with words of peace and truth, ^30

to confirm these days of Purim in their appointed times, as [[people/Mordecai_2|Mordecai]] the Jew and Esther the queen had decreed, and as they had imposed upon themselves and their descendants, in the matter of the fastings and their cry. ^31

The commandment of [[people/Hadassah|Esther]] confirmed these matters of Purim; and it was written in the book. ^32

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