---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 22
verses: 20
---
# 2 Kings 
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
## Chapter 22
[[people/Josiah|Josiah]] was eight years old when he began to reign; and he reigned thirty-one years in Jerusalem:  and his mother's name was [[people/Jedidah|Jedidah]] the daughter of [[people/Adaiah|Adaiah]] of Bozkath. ^1

He did that which was right in the eyes of Yahweh, and walked in all the way of [[people/David|David]] his father, and didn't turn aside to the right hand or to the left. ^2

It happened in the eighteenth year of king Josiah, that the king sent [[people/Shaphan|Shaphan]], the son of [[people/Azaliah|Azaliah]] the son of [[people/Meshullam|Meshullam]], the scribe, to the house of Yahweh, saying, ^3

Go up to [[people/Hilkiah_2|Hilkiah]] the high priest, that he may sum the money which is brought into the house of Yahweh, which the keepers of the threshold have gathered of the people: ^4

and let them deliver it into the hand of the workmen who have the oversight of the house of Yahweh; and let them give it to the workmen who are in the house of Yahweh, to repair the breaches of the house, ^5

to the carpenters, and to the builders, and to the masons, and for buying timber and hewn stone to repair the house. ^6

However there was no reckoning made with them of the money that was delivered into their hand; for they dealt faithfully. ^7

[[people/Hilkiah_2|Hilkiah]] the high priest said to [[people/Shaphan|Shaphan]] the scribe, I have found the book of the law in the house of Yahweh. Hilkiah delivered the book to Shaphan, and he read it. ^8

[[people/Shaphan|Shaphan]] the scribe came to the king, and brought the king word again, and said, Your servants have emptied out the money that was found in the house, and have delivered it into the hand of the workmen who have the oversight of the house of Yahweh. ^9

[[people/Shaphan|Shaphan]] the scribe told the king, saying, [[people/Hilkiah_2|Hilkiah]] the priest has delivered me a book.  Shaphan read it before the king. ^10

It happened, when the king had heard the words of the book of the law, that he tore his clothes. ^11

The king commanded [[people/Hilkiah_2|Hilkiah]] the priest, and [[people/Ahikam|Ahikam]] the son of [[people/Shaphan|Shaphan]], and [[people/Achbor_2|Achbor]] the son of [[people/Micaiah_2|Micaiah]], and Shaphan the scribe, and [[people/Asaiah|Asaiah]] the king's servant, saying, ^12

Go you, inquire of Yahweh for me, and for the people, and for all Judah, concerning the words of this book that is found; for great is the wrath of Yahweh that is kindled against us, because our fathers have not listened to the words of this book, to do according to all that which is written concerning us. ^13

So [[people/Hilkiah_2|Hilkiah]] the priest, and [[people/Ahikam|Ahikam]], and [[people/Achbor_2|Achbor]], and [[people/Shaphan|Shaphan]], and [[people/Asaiah|Asaiah]], went to [[people/Huldah|Huldah]] the prophetess, the wife of [[people/Shallum_2|Shallum]] the son of [[people/Tikvah|Tikvah]], the son of [[people/Harhas|Harhas]], keeper of the wardrobe (now she lived in Jerusalem in the second quarter); and they talked with her. ^14

She said to them, Thus says Yahweh, the God of Israel:  Tell you the man who sent you to me, ^15

Thus says Yahweh, Behold, I will bring evil on this place, and on the inhabitants of it, even all the words of the book which the king of Judah has read. ^16

Because they have forsaken me, and have burned incense to other gods, that they might provoke me to anger with all the work of their hands, therefore my wrath shall be kindled against this place, and it shall not be quenched. ^17

But to the king of Judah, who sent you to inquire of Yahweh, thus shall you tell him, Thus says Yahweh, the God of Israel:  As touching the words which you have heard, ^18

because your heart was tender, and you did humble yourself before Yahweh, when you heard what I spoke against this place, and against the inhabitants of it, that they should become a desolation and a curse, and have torn your clothes, and wept before me; I also have heard you, says Yahweh. ^19

Therefore, behold, I will gather you to your fathers, and you shall be gathered to your grave in peace, neither shall your eyes see all the evil which I will bring on this place. They brought the king word again. ^20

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