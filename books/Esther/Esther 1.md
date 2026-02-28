---
type: chapter
book: Esther 
book_id: 17 
chapter: 1
verses: 22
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
## Chapter 1
Now it happened in the days of [[people/Ahasuerus|Ahasuerus]] (this is Ahasuerus who reigned from India even to Ethiopia, over one hundred twenty-seven provinces), ^1

that in those days, when the [[people/Ahasuerus|King Ahasuerus]] sat on the throne of his kingdom, which was in Shushan the palace, ^2

in the third year of his reign, he made a feast for all his princes and his servants; the power of Persia and Media, the nobles and princes of the provinces, being before him. ^3

He displayed the riches of his glorious kingdom and the honor of his excellent majesty many days, even one hundred eighty days. ^4

When these days were fulfilled, the king made a seven day feast for all the people who were present in Shushan the palace, both great and small, in the court of the garden of the king's palace. ^5

There were hangings of white, green, and blue material, fastened with cords of fine linen and purple to silver rings and marble pillars.  The couches were of gold and silver, on a pavement of red, white, yellow, and black marble. ^6

They gave them drinks in golden vessels of various kinds, including royal wine in abundance, according to the bounty of the king. ^7

In accordance with the law, the drinking was not compulsory; for so the king had instructed all the officials of his house, that they should do according to every man's pleasure. ^8

Also [[people/Vashti|Vashti]] the queen made a feast for the women in the royal house which belonged to [[people/Ahasuerus|King Ahasuerus]]. ^9

On the seventh day, when the heart of the king was merry with wine, he commanded [[people/Mehuman|Mehuman]], [[people/Biztha|Biztha]], [[people/Harbona|Harbona]], [[people/Bigtha|Bigtha]], and [[people/Abagtha|Abagtha]], [[people/Zethar|Zethar]], and Carcass, the seven eunuchs who served in the presence of Ahasuerus the king, ^10

to bring [[people/Vashti|Vashti]] the queen before the king with the royal crown, to show the people and the princes her beauty; for she was beautiful. ^11

But the queen Vashti refused to come at the king's commandment by the eunuchs.  Therefore the king was very angry, and his anger burned in him. ^12

Then the king said to the wise men, who knew the times, (for it was the king's custom to consult those who knew law and judgment; ^13

and the next to him were Carshena, [[people/Shethar|Shethar]], [[people/Admatha|Admatha]], [[people/Tarshish_3|Tarshish]], [[people/Meres|Meres]], [[people/Marsena|Marsena]], and [[people/Memucan|Memucan]], the seven princes of Persia and Media, who saw the king's face, and sat first in the kingdom), ^14

"What shall we do to the queen Vashti according to law, because she has not done the bidding of the [[people/Ahasuerus|King Ahasuerus]] by the eunuchs?" ^15

[[people/Memucan|Memucan]] answered before the king and the princes, "[[people/Vashti|Vashti]] the queen has not done wrong to just the king, but also to all the princes, and to all the people who are in all the provinces of the [[people/Ahasuerus|King Ahasuerus]]. ^16

For this deed of the queen will become known to all women, causing them to show contempt for their husbands, when it is reported, '[[people/Ahasuerus|King Ahasuerus]] commanded [[people/Vashti|Vashti]] the queen to be brought in before him, but she didn't come.' ^17

Today, the princesses of Persia and Media who have heard of the queen's deed will tell all the king's princes. This will cause much contempt and wrath. ^18

If it please the king, let a royal commandment go from him, and let it be written among the laws of the Persians and the Medes, so that it cannot be altered, that [[people/Vashti|Vashti]] may never again come before [[people/Ahasuerus|King Ahasuerus]]; and let the king give her royal estate to another who is better than she. ^19

When the king's decree which he shall make is published throughout all his kingdom (for it is great), all the wives will give their husbands honor, both great and small." ^20

This advice pleased the king and the princes, and the king did according to the word of [[people/Memucan|Memucan]]: ^21

for he sent letters into all the king's provinces, into every province according to its writing, and to every people in their language, that every man should rule his own house, speaking in the language of his own people. ^22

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