---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 37
verses: 21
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
## Chapter 37
[[people/Mattaniah|Zedekiah]] the son of [[people/Josiah|Josiah]] reigned as king, instead of [[people/Jehoiachin|Coniah]] the son of [[people/Eliakim_2|Jehoiakim]], whom [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon made king in the land of Judah. ^1

But neither he, nor his servants, nor the people of the land, did listen to the words of Yahweh, which he spoke by the prophet [[people/Jeremiah_6|Jeremiah]]. ^2

Zedekiah the king sent [[people/Jehucal|Jehucal]] the son of [[people/Shelemiah_6|Shelemiah]], and [[people/Zephaniah_2|Zephaniah]] the son of [[people/Maaseiah_14|Maaseiah]], the priest, to the prophet [[people/Jeremiah_6|Jeremiah]], saying, Pray now to Yahweh our God for us. ^3

Now [[people/Jeremiah_6|Jeremiah]] came in and went out among the people; for they had not put him into prison. ^4

[[people/Pharaoh_8|Pharaoh]]'s army was come forth out of Egypt; and when the Chaldeans who were besieging Jerusalem heard news of them, they broke up from Jerusalem. ^5

Then came the word of Yahweh to the prophet [[people/Jeremiah_6|Jeremiah]], saying, ^6

Thus says Yahweh, the God of Israel, Thus shall you tell the king of Judah, who sent you to me to inquire of me: Behold, [[people/Pharaoh_8|Pharaoh]]'s army, which is come forth to help you, shall return to Egypt into their own land. ^7

The Chaldeans shall come again, and fight against this city; and they shall take it, and burn it with fire. ^8

Thus says Yahweh, Don't deceive yourselves, saying, The Chaldeans shall surely depart from us; for they shall not depart. ^9

For though you had struck the whole army of the Chaldeans who fight against you, and there remained but wounded men among them, yes would they rise up every man in his tent, and burn this city with fire. ^10

It happened that, when the army of the Chaldeans was broken up from Jerusalem for fear of [[people/Pharaoh_8|Pharaoh]]'s army, ^11

then [[people/Jeremiah_6|Jeremiah]] went forth out of Jerusalem to go into the land of Benjamin, to receive his portion there, in the midst of the people. ^12

When he was in the gate of Benjamin, a captain of the guard was there, whose name was [[people/Irijah|Irijah]], the son of [[people/Shelemiah_7|Shelemiah]], the son of [[people/Hananiah_11|Hananiah]]; and he laid hold on [[people/Jeremiah_6|Jeremiah]] the prophet, saying, You are falling away to the Chaldeans. ^13

Then said [[people/Jeremiah_6|Jeremiah]], It is false; I am not falling away to the Chaldeans.  But he didn't listen to him; so [[people/Irijah|Irijah]] laid hold on Jeremiah, and brought him to the princes. ^14

The princes were angry with [[people/Jeremiah_6|Jeremiah]], and struck him, and put him in prison in the house of Jonathan the scribe; for they had made that the prison. ^15

When [[people/Jeremiah_6|Jeremiah]] was come into the dungeon house, and into the cells, and Jeremiah had remained there many days; ^16

Then Zedekiah the king sent, and fetched him: and the king asked him secretly in his house, and said, Is there any word from Yahweh?  [[people/Jeremiah_6|Jeremiah]] said, There is. He said also, You shall be delivered into the hand of the king of Babylon. ^17

Moreover [[people/Jeremiah_6|Jeremiah]] said to king Zedekiah, Wherein have I sinned against you, or against your servants, or against this people, that you have put me in prison? ^18

Where now are your prophets who prophesied to you, saying, The king of Babylon shall not come against you, nor against this land? ^19

Now please hear, my lord the king:  please let my supplication be presented before you, that you not cause me to return to the house of [[people/Jonathan_13|Jonathan]] the scribe, lest I die there. ^20

Then Zedekiah the king commanded, and they committed [[people/Jeremiah_6|Jeremiah]] into the court of the guard; and they gave him daily a loaf of bread out of the bakers' street, until all the bread in the city was spent.  Thus Jeremiah remained in the court of the guard. ^21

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