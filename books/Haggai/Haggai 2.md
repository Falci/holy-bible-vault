---
type: chapter
book: Haggai 
book_id: 37 
chapter: 2
verses: 23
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
## Chapter 2
In the seventh month, in the twenty-first day of the month, the Word of Yahweh came by [[people/Haggai|Haggai]] the prophet, saying, ^1

"Speak now to [[people/Zerubbabel_2|Zerubbabel]], the son of [[people/Shealtiel_2|Shealtiel]], governor of Judah, and to [[people/Joshua_4|Joshua]], the son of [[people/Jehozadak_2|Jehozadak]], the high priest, and to the remnant of the people, saying, ^2

'Who is left among you who saw this house in its former glory? How do you see it now?  Isn't it in your eyes as nothing? ^3

Yet now be strong, [[people/Zerubbabel_2|Zerubbabel]],' says Yahweh. 'Be strong, [[people/Joshua_4|Joshua]], son of [[people/Jehozadak_2|Jehozadak]], the high priest. Be strong, all you people of the land,' says Yahweh, 'and work, for I am with you,' says Yahweh of Armies. ^4

This is the word that I covenanted with you when you came out of Egypt, and my Spirit lived among you. 'Don't be afraid.' ^5

For this is what Yahweh of Armies says:  'Yet once, it is a little while, and I will shake the heavens, the earth, the sea, and the dry land; ^6

and I will shake all nations.  The precious things of all nations will come, and I will fill this house with glory, says Yahweh of Armies. ^7

The silver is mine, and the gold is mine,' says Yahweh of Armies. ^8

'The latter glory of this house will be greater than the former,' says Yahweh of Armies; 'and in this place will I give peace,' says Yahweh of Armies." ^9

In the twenty-fourth day of the ninth month, in the second year of [[people/Darius|Darius]], the Word of Yahweh came by [[people/Haggai|Haggai]] the prophet, saying, ^10

"Thus says Yahweh of Armies:  Ask now the priests concerning the law, saying, ^11

'If someone carries holy meat in the fold of his garment, and with his fold touches bread, stew, wine, oil, or any food, will it become holy?'"  The priests answered, "No." ^12

Then [[people/Haggai|Haggai]] said, "If one who is unclean by reason of a dead body touch any of these, will it be unclean?" The priests answered, "It will be unclean." ^13

Then Haggai answered, "'So is this people, and so is this nation before me,' says Yahweh; 'and so is every work of their hands. That which they offer there is unclean. ^14

Now, please consider from this day and backward, before a stone was laid on a stone in the temple of Yahweh. ^15

Through all that time, when one came to a heap of twenty measures, there were only ten.  When one came to the wine vat to draw out fifty, there were only twenty. ^16

I struck you with blight, mildew, and hail in all the work of your hands; yet you didn't turn to me,' says Yahweh. ^17

'Consider, please, from this day and backward, from the twenty-fourth day of the ninth month, since the day that the foundation of Yahweh's temple was laid, consider it. ^18

Is the seed yet in the barn?  Yes, the vine, the fig tree, the pomegranate, and the olive tree haven't brought forth. From this day will I bless you.'" ^19

The Word of Yahweh came the second time to [[people/Haggai|Haggai]] in the twenty-fourth day of the month, saying, ^20

"Speak to [[people/Zerubbabel_2|Zerubbabel]], governor of Judah, saying, 'I will shake the heavens and the earth. ^21

I will overthrow the throne of kingdoms.  I will destroy the strength of the kingdoms of the nations. I will overthrow the chariots, and those who ride in them. The horses and their riders will come down, everyone by the sword of his brother. ^22

In that day, says Yahweh of Armies, will I take you, [[people/Zerubbabel_2|Zerubbabel]], my servant, the son of [[people/Shealtiel_2|Shealtiel]],' says Yahweh, 'and will make you as a signet, for I have chosen you,' says Yahweh of Armies." ^23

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