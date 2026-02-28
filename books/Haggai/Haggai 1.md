---
type: chapter
book: Haggai 
book_id: 37 
chapter: 1
verses: 15
---
# Haggai 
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
In the second year of [[people/Darius|Darius]] the king, in the sixth month, in the first day of the month, the Word of Yahweh came by [[people/Haggai|Haggai]], the prophet, to [[people/Zerubbabel_2|Zerubbabel]], the son of [[people/Shealtiel_2|Shealtiel]], governor of Judah, and to [[people/Joshua_4|Joshua]], the son of [[people/Jehozadak_2|Jehozadak]], the high priest, saying, ^1

"This is what Yahweh of Armies says:  These people say, 'The time hasn't yet come, the time for Yahweh's house to be built.'" ^2

Then the Word of Yahweh came by [[people/Haggai|Haggai]], the prophet, saying, ^3

"Is it a time for you yourselves to dwell in your paneled houses, while this house lies waste? ^4

Now therefore this is what Yahweh of Armies says: Consider your ways. ^5

You have sown much, and bring in little.  You eat, but you don't have enough.  You drink, but you aren't filled with drink. You clothe yourselves, but no one is warm, and he who earns wages earns wages to put them into a bag with holes in it." ^6

This is what Yahweh of Armies says:  "Consider your ways. ^7

Go up to the mountain, bring wood, and build the house. I will take pleasure in it, and I will be glorified," says Yahweh. ^8

"You looked for much, and, behold, it came to little; and when you brought it home, I blew it away.  Why?" says Yahweh of Armies, "Because of my house that lies waste, while each of you is busy with his own house. ^9

Therefore for your sake the heavens withhold the dew, and the earth withholds its fruit. ^10

I called for a drought on the land, on the mountains, on the grain, on the new wine, on the oil, on that which the ground brings forth, on men, on livestock, and on all the labor of the hands." ^11

Then [[people/Zerubbabel_2|Zerubbabel]], the son of [[people/Shealtiel_2|Shealtiel]], and [[people/Joshua_4|Joshua]], the son of [[people/Jehozadak_2|Jehozadak]], the high priest, with all the remnant of the people, obeyed the voice of Yahweh, their God, and the words of [[people/Haggai|Haggai]], the prophet, as Yahweh, their God, had sent him; and the people feared Yahweh. ^12

Then [[people/Haggai|Haggai]], Yahweh's messenger, spoke in Yahweh's message to the people, saying, "I am with you," says Yahweh. ^13

Yahweh stirred up the spirit of [[people/Zerubbabel_2|Zerubbabel]], the son of [[people/Shealtiel_2|Shealtiel]], governor of Judah, and the spirit of [[people/Joshua_4|Joshua]], the son of [[people/Jehozadak_2|Jehozadak]], the high priest, and the spirit of all the remnant of the people; and they came and worked on the house of Yahweh of Armies, their [[people/YHVH|God]], ^14

in the twenty-fourth day of the month, in the sixth month, in the second year of [[people/Darius|Darius]] the king. ^15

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