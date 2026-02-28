---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 8
verses: 23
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
## Chapter 8
The word of Yahweh of Armies came to me. ^1

Thus says Yahweh of Armies:  "I am jealous for Zion with great jealousy, and I am jealous for her with great wrath." ^2

Thus says Yahweh:  "I have returned to Zion, and will dwell in the midst of Jerusalem.  Jerusalem shall be called 'The City of Truth;' and the mountain of Yahweh of Armies, 'The Holy Mountain.'" ^3

Thus says Yahweh of Armies:  "Old men and old women will again dwell in the streets of Jerusalem, every man with his staff in his hand for very age. ^4

The streets of the city will be full of boys and girls playing in its streets." ^5

Thus says Yahweh of Armies:  "If it is marvelous in the eyes of the remnant of this people in those days, should it also be marvelous in my eyes?" says Yahweh of Armies. ^6

Thus says Yahweh of Armies:  "Behold, I will save my people from the east country, and from the west country; ^7

and I will bring them, and they will dwell in the midst of Jerusalem; and they will be my people, and I will be their [[people/YHVH|God]], in truth and in righteousness." ^8

Thus says Yahweh of Armies:  "Let your hands be strong, you who hear in these days these words from the mouth of the prophets who were in the day that the foundation of the house of Yahweh of Armies was laid, even the temple, that it might be built. ^9

For before those days there was no wages for man, nor any wages for an animal; neither was there any peace to him who went out or came in, because of the adversary. For I set all men everyone against his neighbor. ^10

But now I will not be to the remnant of this people as in the former days," says Yahweh of Armies. ^11

"For the seed of peace and the vine will yield its fruit, and the ground will give its increase, and the heavens will give their dew; and I will cause the remnant of this people to inherit all these things. ^12

It shall come to pass that, as you were a curse among the nations, house of [[people/Judah|Judah]] and house of [[people/Jacob|Israel]], so will I save you, and you shall be a blessing.  Don't be afraid. Let your hands be strong." ^13

For thus says Yahweh of Armies:  "As I thought to do evil to you, when your fathers provoked me to wrath," says Yahweh of Armies, "and I didn't repent; ^14

so again have I thought in these days to do good to Jerusalem and to the house of [[people/Judah|Judah]].  Don't be afraid. ^15

These are the things that you shall do:  speak every man the truth with his neighbor.  Execute the judgment of truth and peace in your gates, ^16

and let none of you devise evil in your hearts against his neighbor, and love no false oath:  for all these are things that I hate," says Yahweh. ^17

The word of Yahweh of Armies came to me. ^18

Thus says Yahweh of Armies:  "The fasts of the fourth fifth, seventh, and tenth months shall be for the house of [[people/Judah|Judah]] joy and gladness, and cheerful feasts.  Therefore love truth and peace." ^19

Thus says Yahweh of Armies:  "Many peoples, and the inhabitants of many cities will yet come; ^20

and the inhabitants of one shall go to another, saying, 'Let us go speedily to entreat the favor of Yahweh, and to seek Yahweh of Armies.  I will go also.' ^21

Yes, many peoples and strong nations will come to seek Yahweh of Armies in Jerusalem, and to entreat the favor of Yahweh." ^22

Thus says Yahweh of Armies:  "In those days, ten men will take hold, out of all the languages of the nations, they will take hold of the skirt of him who is a Jew, saying, 'We will go with you, for we have heard that [[people/YHVH|God]] is with you.'" ^23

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