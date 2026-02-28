---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 1
verses: 19
---
# Jeremiah 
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
The words of [[people/Jeremiah_6|Jeremiah]] the son of [[people/Hilkiah_2|Hilkiah]], of the priests who were in Anathoth in the land of Benjamin: ^1

to whom the word of Yahweh came in the days of [[people/Josiah|Josiah]] the son of [[people/Amon_2|Amon]], king of Judah, in the thirteenth year of his reign. ^2

It came also in the days of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah, to the end of the eleventh year of [[people/Mattaniah|Zedekiah]], the son of [[people/Josiah|Josiah]], king of Judah, to the carrying away of Jerusalem captive in the fifth month. ^3

Now the word of Yahweh came to me, saying, ^4

Before I formed you in the belly I knew you, and before you came forth out of the womb I sanctified you; I have appointed you a prophet to the nations. ^5

Then said I, Ah, Lord Yahweh! behold, I don't know how to speak; for I am a child. ^6

But Yahweh said to me, Don't say, I am a child; for to whoever I shall send you, you shall go, and whatever I shall command you, you shall speak. ^7

Don't be afraid because of them; for I am with you to deliver you, says Yahweh. ^8

Then Yahweh put forth his hand, and touched my mouth; and Yahweh said to me, Behold, I have put my words in your mouth: ^9

behold, I have this day set you over the nations and over the kingdoms, to pluck up and to break down and to destroy and to overthrow, to build and to plant. ^10

Moreover the word of Yahweh came to me, saying, [[people/Jeremiah_6|Jeremiah]], what see you?  I said, I see a rod of an almond tree. ^11

Then said Yahweh to me, You have well seen:  for I watch over my word to perform it. ^12

The word of Yahweh came to me the second time, saying, What see you? I said, I see a boiling caldron; and the face of it is from the north. ^13

Then Yahweh said to me, Out of the north evil shall break forth on all the inhabitants of the land. ^14

For, behold, I will call all the families of the kingdoms of the north, says Yahweh; and they shall come, and they shall set everyone his throne at the entrance of the gates of Jerusalem, and against all the walls of it round about, and against all the cities of Judah. ^15

I will utter my judgments against them touching all their wickedness, in that they have forsaken me, and have burned incense to other gods, and worshiped the works of their own hands. ^16

You therefore gird up your waist, and arise, and speak to them all that I command you:  don't be dismayed at them, lest I dismay you before them. ^17

For, behold, I have made you this day a fortified city, and an iron pillar, and bronze walls, against the whole land, against the kings of Judah, against the princes of it, against the priests of it, and against the people of the land. ^18

They shall fight against you; but they shall not prevail against you: for I am with you, says Yahweh, to deliver you. ^19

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