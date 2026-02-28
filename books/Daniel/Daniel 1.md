---
type: chapter
book: Daniel 
book_id: 27 
chapter: 1
verses: 21
---
# Daniel 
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
In the third year of the reign of [[people/Eliakim_2|Jehoiakim]] king of Judah came [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon to Jerusalem, and besieged it. ^1

The [[people/YHVH|Lord]] gave [[people/Eliakim_2|Jehoiakim]] king of Judah into his hand, with part of the vessels of the house of [[people/YHVH|God]]; and he carried them into the land of Shinar to the house of his god: and he brought the vessels into the treasure house of his god. ^2

The king spoke to [[people/Ashpenaz|Ashpenaz]] the master of his eunuchs, that he should bring in [certain] of the children of [[people/Jacob|Israel]], even of the seed royal and of the nobles; ^3

youths in whom was no blemish, but well-favored, and skillful in all wisdom, and endowed with knowledge, and understanding science, and such as had ability to stand in the king's palace; and that he should teach them the learning and the language of the Chaldeans. ^4

The king appointed for them a daily portion of the king's dainties, and of the wine which he drank, and that they should be nourished three years; that at the end of it they should stand before the king. ^5

Now among these were, of the children of [[people/Judah|Judah]], [[people/Daniel_2|Daniel]], [[people/Hananiah_12|Hananiah]], [[people/Mishael_3|Mishael]], and [[people/Azariah_18|Azariah]]. ^6

The prince of the eunuchs gave names to them:  to [[people/Daniel_2|Daniel]] he gave [the name of] [[people/Daniel_2|Belteshazzar]]; and to [[people/Hananiah_12|Hananiah]], [of] [[people/Hananiah_12|Shadrach]]; and to [[people/Mishael_3|Mishael]], [of] [[people/Mishael_3|Meshach]]; and to [[people/Azariah_18|Azariah]], [of] Abednego. ^7

But [[people/Daniel_2|Daniel]] purposed in his heart that he would not defile himself with the king's dainties, nor with the wine which he drank: therefore he requested of the prince of the eunuchs that he might not defile himself. ^8

Now [[people/YHVH|God]] made [[people/Daniel_2|Daniel]] to find kindness and compassion in the sight of the prince of the eunuchs. ^9

The prince of the eunuchs said to [[people/Daniel_2|Daniel]], I fear my lord the king, who has appointed your food and your drink: for why should he see your faces worse looking than the youths who are of your own age? so would you endanger my head with the king. ^10

Then said [[people/Daniel_2|Daniel]] to the steward whom the prince of the eunuchs had appointed over Daniel, [[people/Hananiah_12|Hananiah]], [[people/Mishael_3|Mishael]], and [[people/Azariah_18|Azariah]]: ^11

Prove your servants, I beg you, ten days; and let them give us pulse to eat, and water to drink. ^12

Then let our faces be looked on before you, and the face of the youths who eat of the king's dainties; and as you see, deal with your servants. ^13

So he listened to them in this matter, and proved them ten days. ^14

At the end of ten days their faces appeared fairer, and they were fatter in flesh, than all the youths who ate of the king's dainties. ^15

So the steward took away their dainties, and the wine that they should drink, and gave them pulse. ^16

Now as for these four youths, [[people/YHVH|God]] gave them knowledge and skill in all learning and wisdom:  and [[people/Daniel_2|Daniel]] had understanding in all visions and dreams. ^17

At the end of the days which the king had appointed for bringing them in, the prince of the eunuchs brought them in before [[people/Nebuchadnezzar|Nebuchadnezzar]]. ^18

The king talked with them; and among them all was found none like [[people/Daniel_2|Daniel]], [[people/Hananiah_12|Hananiah]], [[people/Mishael_3|Mishael]], and [[people/Azariah_18|Azariah]]: therefore stood they before the king. ^19

In every matter of wisdom and understanding, concerning which the king inquired of them, he found them ten times better than all the magicians and enchanters who were in all his realm. ^20

[[people/Daniel_2|Daniel]] continued even to the first year of king [[people/Cyrus|Cyrus]]. ^21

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