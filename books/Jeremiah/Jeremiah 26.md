---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 26
verses: 24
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
## Chapter 26
In the beginning of the reign of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah, came this word from Yahweh, saying, ^1

Thus says Yahweh:  Stand in the court of Yahweh's house, and speak to all the cities of Judah, which come to worship in Yahweh's house, all the words that I command you to speak to them; don't diminish a word. ^2

It may be they will listen, and turn every man from his evil way; that I may repent me of the evil which I purpose to do to them because of the evil of their doings. ^3

You shall tell them, Thus says Yahweh:  If you will not listen to me, to walk in my law, which I have set before you, ^4

to listen to the words of my servants the prophets, whom I send to you, even rising up early and sending them, but you have not listened; ^5

then will I make this house like Shiloh, and will make this city a curse to all the nations of the earth. ^6

The priests and the prophets and all the people heard [[people/Jeremiah_6|Jeremiah]] speaking these words in the house of Yahweh. ^7

It happened, when [[people/Jeremiah_6|Jeremiah]] had made an end of speaking all that Yahweh had commanded him to speak to all the people, that the priests and the prophets and all the people laid hold on him, saying, You shall surely die. ^8

Why have you prophesied in the name of Yahweh, saying, This house shall be like Shiloh, and this city shall be desolate, without inhabitant?  All the people were gathered to [[people/Jeremiah_6|Jeremiah]] in the house of Yahweh. ^9

When the princes of Judah heard these things, they came up from the king's house to the house of Yahweh; and they sat in the entry of the new gate of Yahweh's [house]. ^10

Then spoke the priests and the prophets to the princes and to all the people, saying, This man is worthy of death; for he has prophesied against this city, as you have heard with your ears. ^11

Then spoke Jeremiah to all the princes and to all the people, saying, Yahweh sent me to prophesy against this house and against this city all the words that you have heard. ^12

Now therefore amend your ways and your doings, and obey the voice of Yahweh your God; and Yahweh will repent him of the evil that he has pronounced against you. ^13

But as for me, behold, I am in your hand:  do with me as is good and right in your eyes. ^14

Only know for certain that, if you put me to death, you will bring innocent blood on yourselves, and on this city, and on the inhabitants of it; for of a truth Yahweh has sent me to you to speak all these words in your ears. ^15

Then said the princes and all the people to the priests and to the prophets:  This man is not worthy of death; for he has spoken to us in the name of Yahweh our God. ^16

Then rose up certain of the elders of the land, and spoke to all the assembly of the people, saying, ^17

[[people/Micah_4|Micah]] the Morashtite prophesied in the days of [[people/Hezekiah|Hezekiah]] king of Judah; and he spoke to all the people of Judah, saying, Thus says Yahweh of Armies:  Zion shall be plowed as a field, and Jerusalem shall become heaps, and the mountain of the house as the high places of a forest. ^18

Did [[people/Hezekiah|Hezekiah]] king of Judah and all Judah put him to death? Didn't he fear Yahweh, and entreat the favor of Yahweh, and Yahweh repented him of the evil which he had pronounced against them? Thus should we commit great evil against our own souls. ^19

There was also a man who prophesied in the name of Yahweh, [[people/Uriah_4|Uriah]] the son of [[people/Shemaiah_20|Shemaiah]] of Kiriath Jearim; and he prophesied against this city and against this land according to all the words of [[people/Jeremiah_6|Jeremiah]]: ^20

and when Jehoiakim the king, with all his mighty men, and all the princes, heard his words, the king sought to put him to death; but when [[people/Uriah_4|Uriah]] heard it, he was afraid, and fled, and went into Egypt: ^21

and Jehoiakim the king sent men into Egypt, [namely], [[people/Elnathan|Elnathan]] the son of [[people/Achbor_2|Achbor]], and certain men with him, into Egypt; ^22

and they fetched forth [[people/Uriah_4|Uriah]] out of Egypt, and brought him to Jehoiakim the king, who killed him with the sword, and cast his dead body into the graves of the common people. ^23

But the hand of [[people/Ahikam|Ahikam]] the son of [[people/Shaphan|Shaphan]] was with [[people/Jeremiah_6|Jeremiah]], that they should not give him into the hand of the people to put him to death. ^24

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