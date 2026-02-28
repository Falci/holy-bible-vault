---
type: chapter
book: Esther 
book_id: 17 
chapter: 2
verses: 23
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
## Chapter 2
After these things, when the wrath of [[people/Ahasuerus|King Ahasuerus]] was pacified, he remembered [[people/Vashti|Vashti]], and what she had done, and what was decreed against her. ^1

Then the king's servants who served him said, "Let beautiful young virgins be sought for the king. ^2

Let the king appoint officers in all the provinces of his kingdom, that they may gather together all the beautiful young virgins to the citadel of Susa, to the women's house, to the custody of [[people/Hegai|Hegai]] the king's eunuch, keeper of the women. Let cosmetics be given them; ^3

and let the maiden who pleases the king be queen instead of [[people/Vashti|Vashti]]." The thing pleased the king, and he did so. ^4

There was a certain Jew in the citadel of Susa, whose name was [[people/Mordecai_2|Mordecai]], the son of [[people/Jair_3|Jair]], the son of [[people/Shimei_17|Shimei]], the son of [[people/Kish_4|Kish]], a Benjamite, ^5

who had been carried away from Jerusalem with the captives who had been carried away with [[people/Jehoiachin|Jeconiah]] king of Judah, whom [[people/Nebuchadnezzar|Nebuchadnezzar]] the king of Babylon had carried away. ^6

He brought up [[people/Hadassah|Hadassah]], that is, [[people/Hadassah|Esther]], his uncle's daughter; for she had neither father nor mother.  The maiden was fair and beautiful; and when her father and mother were dead, [[people/Mordecai_2|Mordecai]] took her for his own daughter. ^7

So it happened, when the king's commandment and his decree was heard, and when many maidens were gathered together to the citadel of Susa, to the custody of [[people/Hegai|Hegai]], that [[people/Hadassah|Esther]] was taken into the king's house, to the custody of Hegai, keeper of the women. ^8

The maiden pleased him, and she obtained kindness from him. He quickly gave her cosmetics and her portions of food, and the seven choice maidens who were to be given her out of the king's house.  He moved her and her maidens to the best place in the women's house. ^9

[[people/Hadassah|Esther]] had not made known her people nor her relatives, because [[people/Mordecai_2|Mordecai]] had instructed her that she should not make it known. ^10

[[people/Mordecai_2|Mordecai]] walked every day in front of the court of the women's house, to find out how [[people/Hadassah|Esther]] did, and what would become of her. ^11

Each young woman's turn came to go in to [[people/Ahasuerus|King Ahasuerus]] after her purification for twelve months (for so were the days of their purification accomplished, six months with oil of myrrh, and six months with sweet fragrances and with preparations for beautifying women). ^12

The young woman then came to the king like this:  whatever she desired was given her to go with her out of the women's house to the king's house. ^13

In the evening she went, and on the next day she returned into the second women's house, to the custody of [[people/Shaashgaz|Shaashgaz]], the king's eunuch, who kept the concubines.  She came in to the king no more, unless the king delighted in her, and she was called by name. ^14

Now when the turn of [[people/Hadassah|Esther]], the daughter of [[people/Abihail_5|Abihail]] the uncle of [[people/Mordecai_2|Mordecai]], who had taken her for his daughter, came to go in to the king, she required nothing but what [[people/Hegai|Hegai]] the king's eunuch, the keeper of the women, advised.  Esther obtained favor in the sight of all those who looked at her. ^15

So [[people/Hadassah|Esther]] was taken to [[people/Ahasuerus|King Ahasuerus]] into his royal house in the tenth month, which is the month Tebeth, in the seventh year of his reign. ^16

The king loved [[people/Hadassah|Esther]] more than all the women, and she obtained favor and kindness in his sight more than all the virgins; so that he set the royal crown on her head, and made her queen instead of [[people/Vashti|Vashti]]. ^17

Then the king made a great feast for all his princes and his servants, even [[people/Hadassah|Esther]]'s feast; and he proclaimed a holiday in the provinces, and gave gifts according to the king's bounty. ^18

When the virgins were gathered together the second time, [[people/Mordecai_2|Mordecai]] was sitting in the king's gate. ^19

[[people/Hadassah|Esther]] had not yet made known her relatives nor her people, as [[people/Mordecai_2|Mordecai]] had charged her; for Esther obeyed Mordecai, like she did when she was brought up by him. ^20

In those days, while [[people/Mordecai_2|Mordecai]] was sitting in the king's gate, two of the king's eunuchs, [[people/Bigthan|Bigthan]] and [[people/Teresh|Teresh]], who were doorkeepers, were angry, and sought to lay hands on the [[people/Ahasuerus|King Ahasuerus]]. ^21

This thing became known to [[people/Mordecai_2|Mordecai]], who informed [[people/Hadassah|Esther]] the queen; and Esther informed the king in Mordecai's name. ^22

When this matter was investigated, and it was found to be so, they were both hanged on a tree; and it was written in the book of the chronicles in the king's presence. ^23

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