---
type: chapter
book: Zechariah 
book_id: 38 
chapter: 1
verses: 21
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
## Chapter 1
In the eighth month, in the second year of [[people/Darius|Darius]], the word of Yahweh came to [[people/Zechariah_13|Zechariah]] the son of [[people/Berechiah_6|Berechiah]], the son of [[people/Iddo_5|Iddo]], the prophet, saying, ^1

"Yahweh was very displeased with your fathers. ^2

Therefore tell them:  Thus says Yahweh of Armies:  'Return to me,' says Yahweh of Armies, 'and I will return to you,' says Yahweh of Armies. ^3

Don't you be like your fathers, to whom the former prophets proclaimed, saying:  Thus says Yahweh of Armies, 'Return now from your evil ways, and from your evil doings;' but they did not hear, nor listen to me, says Yahweh. ^4

Your fathers, where are they?  And the prophets, do they live forever? ^5

But my words and my decrees, which I commanded my servants the prophets, didn't they overtake your fathers? "Then they repented and said, 'Just as Yahweh of Armies determined to do to us, according to our ways, and according to our practices, so he has dealt with us.'" ^6

On the twenty-fourth day of the eleventh month, which is the month Shebat, in the second year of [[people/Darius|Darius]], the word of Yahweh came to [[people/Zechariah_13|Zechariah]] the son of [[people/Berechiah_6|Berechiah]], the son of [[people/Iddo_5|Iddo]], the prophet, saying, ^7

"I had a vision in the night, and behold, a man riding on a red horse, and he stood among the myrtle trees that were in a ravine; and behind him there were red, brown, and white horses. ^8

Then I asked, 'My lord, what are these?'"  The angel who talked with me said to me, "I will show you what these are." ^9

The man who stood among the myrtle trees answered, "They are the ones Yahweh has sent to go back and forth through the earth." ^10

They reported to the angel of Yahweh who stood among the myrtle trees, and said, "We have walked back and forth through the earth, and behold, all the earth is at rest and in peace." ^11

Then the angel of Yahweh replied, "O Yahweh of Armies, how long will you not have mercy on Jerusalem and on the cities of Judah, against which you have had indignation these seventy years?" ^12

Yahweh answered the angel who talked with me with kind and comforting words. ^13

So the angel who talked with me said to me, "Proclaim, saying, 'Thus says Yahweh of Armies:  "I am jealous for Jerusalem and for Zion with a great jealousy. ^14

I am very angry with the nations that are at ease; for I was but a little displeased, but they added to the calamity." ^15

Therefore thus says Yahweh:  "I have returned to Jerusalem with mercy.  My house shall be built in it," says Yahweh of Armies, "and a line shall be stretched forth over Jerusalem."' ^16

"Proclaim further, saying, 'Thus says Yahweh of Armies:  "My cities will again overflow with prosperity, and Yahweh will again comfort Zion, and will again choose Jerusalem."'" ^17

I lifted up my eyes, and saw, and behold, four horns. ^18

I asked the angel who talked with me, "What are these?" He answered me, "These are the horns which have scattered Judah, Israel, and Jerusalem." ^19

Yahweh showed me four craftsmen. ^20

Then I asked, "What are these coming to do?"  He said, "These are the horns which scattered Judah, so that no man lifted up his head; but these have come to terrify them, to cast down the horns of the nations, which lifted up their horn against the land of Judah to scatter it." ^21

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