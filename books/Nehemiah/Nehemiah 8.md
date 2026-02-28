---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 8
verses: 18
---
# Nehemiah 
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
All the people gathered themselves together as one man into the broad place that was before the water gate; and they spoke to [[people/Ezra|Ezra]] the scribe to bring the book of the law of [[people/Moses|Moses]], which Yahweh had commanded to Israel. ^1

[[people/Ezra|Ezra]] the priest brought the law before the assembly, both men and women, and all who could hear with understanding, on the first day of the seventh month. ^2

He read therein before the broad place that was before the water gate from early morning until midday, in the presence of the men and the women, and of those who could understand; and the ears of all the people were [attentive] to the book of the law. ^3

[[people/Ezra|Ezra]] the scribe stood on a pulpit of wood, which they had made for the purpose; and beside him stood [[people/Mattithiah_5|Mattithiah]], and [[people/Shema_4|Shema]], and [[people/Anaiah|Anaiah]], and [[people/Uriah_3|Uriah]], and [[people/Hilkiah_3|Hilkiah]], and [[people/Maaseiah_10|Maaseiah]], on his right hand; and on his left hand, [[people/Pedaiah_5|Pedaiah]], and [[people/Mishael_2|Mishael]], and [[people/Malchijah_2|Malchijah]], and [[people/Hashum_2|Hashum]], and [[people/Hashbaddanah|Hashbaddanah]], [[people/Zechariah_13|Zechariah]], [and] [[people/Meshullam_13|Meshullam]]. ^4

[[people/Ezra|Ezra]] opened the book in the sight of all the people; (for he was above all the people;) and when he opened it, all the people stood up: ^5

and [[people/Ezra|Ezra]] blessed Yahweh, the great [[people/YHVH|God]].  All the people answered, Amen, Amen, with the lifting up of their hands: and they bowed their heads, and worshiped Yahweh with their faces to the ground. ^6

Also [[people/Jeshua_7|Jeshua]], and [[people/Bani_7|Bani]], and [[people/Sherebiah_2|Sherebiah]], [[people/Jamin_3|Jamin]], [[people/Akkub_2|Akkub]], [[people/Shabbethai_2|Shabbethai]], [[people/Hodiah_2|Hodiah]], [[people/Maaseiah_10|Maaseiah]], [[people/Kelita|Kelita]], [[people/Azariah_16|Azariah]], [[people/Jozabad_8|Jozabad]], [[people/Hanan_4|Hanan]], [[people/Pelaiah_2|Pelaiah]], and the Levites, caused the people to understand the law: and the people [stood] in their place. ^7

They read in the book, in the law of [[people/YHVH|God]], distinctly; and they gave the sense, so that they understood the reading. ^8

[[people/Nehemiah|Nehemiah]], who was the governor, and [[people/Ezra|Ezra]] the priest the scribe, and the Levites who taught the people, said to all the people, This day is holy to Yahweh your God; don't mourn, nor weep. For all the people wept, when they heard the words of the law. ^9

Then he said to them, Go your way, eat the fat, and drink the sweet, and send portions to him for whom nothing is prepared; for this day is holy to our [[people/YHVH|Lord]].  Don't be grieved; for the joy of Yahweh is your strength. ^10

So the Levites stilled all the people, saying, Hold your peace, for the day is holy; neither be you grieved. ^11

All the people went their way to eat, and to drink, and to send portions, and to make great mirth, because they had understood the words that were declared to them. ^12

On the second day were gathered together the heads of fathers' [houses] of all the people, the priests, and the Levites, to [[people/Ezra|Ezra]] the scribe, even to give attention to the words of the law. ^13

They found written in the law, how that Yahweh had commanded by [[people/Moses|Moses]], that the children of [[people/Jacob|Israel]] should dwell in booths in the feast of the seventh month; ^14

and that they should publish and proclaim in all their cities, and in Jerusalem, saying, Go forth to the mountain, and get olive branches, and branches of wild olive, and myrtle branches, and palm branches, and branches of thick trees, to make booths, as it is written. ^15

So the people went forth, and brought them, and made themselves booths, everyone on the roof of his house, and in their courts, and in the courts of the house of [[people/YHVH|God]], and in the broad place of the water gate, and in the broad place of the gate of Ephraim. ^16

All the assembly of those who were come again out of the captivity made booths, and lived in the booths; for since the days of Jeshua the son of [[people/Nun|Nun]] to that day the children of [[people/Jacob|Israel]] had not done so. There was very great gladness. ^17

Also day by day, from the first day to the last day, he read in the book of the law of [[people/YHVH|God]].  They kept the feast seven days; and on the eighth day was a solemn assembly, according to the ordinance. ^18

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