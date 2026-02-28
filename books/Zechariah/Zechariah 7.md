---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 7
verses: 14
---
# Zechariah 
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
It happened in the fourth year of king Darius that the word of Yahweh came to [[people/Zechariah_13|Zechariah]] in the fourth day of the ninth month, the month of Chislev. ^1

The people of Bethel sent [[people/Sharezer_2|Sharezer]] and Regem Melech, and their men, to entreat Yahweh's favor, ^2

and to speak to the priests of the house of Yahweh of Armies, and to the prophets, saying, "Should I weep in the fifth month, separating myself, as I have done these so many years?" ^3

Then the word of Yahweh of Armies came to me, saying, ^4

"Speak to all the people of the land, and to the priests, saying, 'When you fasted and mourned in the fifth and in the seventh month for these seventy years, did you at all fast to me, really to me? ^5

When you eat, and when you drink, don't you eat for yourselves, and drink for yourselves? ^6

Aren't these the words which Yahweh proclaimed by the former prophets, when Jerusalem was inhabited and in prosperity, and its cities around her, and the South and the lowland were inhabited?'" ^7

The word of Yahweh came to [[people/Zechariah_13|Zechariah]], saying, ^8

"Thus has Yahweh of Armies spoken, saying, 'Execute true judgment, and show kindness and compassion every man to his brother. ^9

Don't oppress the widow, nor the fatherless, the foreigner, nor the poor; and let none of you devise evil against his brother in your heart.' ^10

But they refused to listen, and turned their backs, and stopped their ears, that they might not hear. ^11

Yes, they made their hearts as hard as flint, lest they might hear the law, and the words which Yahweh of Armies had sent by his Spirit by the former prophets.  Therefore great wrath came from Yahweh of Armies. ^12

It has come to pass that, as he called, and they refused to listen, so they will call, and I will not listen," said Yahweh of Armies; ^13

"but I will scatter them with a whirlwind among all the nations which they have not known.  Thus the land was desolate after them, so that no man passed through nor returned: for they made the pleasant land desolate." ^14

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