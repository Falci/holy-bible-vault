---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 21
verses: 14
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
## Chapter 21
The word which came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, when king Zedekiah sent to him [[people/Pashhur|Pashhur]] the son of [[people/Malchijah_2|Malchijah]], and [[people/Zephaniah_2|Zephaniah]] the son of [[people/Maaseiah_14|Maaseiah]], the priest, saying, ^1

Please inquire of Yahweh for us; for [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon makes war against us:  peradventure Yahweh will deal with us according to all his wondrous works, that he may go up from us. ^2

Then said [[people/Jeremiah_6|Jeremiah]] to them, Thus shall you tell [[people/Mattaniah|Zedekiah]]: ^3

Thus says Yahweh, the God of Israel, Behold, I will turn back the weapons of war that are in your hands, with which you fight against the king of Babylon, and against the Chaldeans who besiege you, without the walls; and I will gather them into the midst of this city. ^4

I myself will fight against you with an outstretched hand and with a strong arm, even in anger, and in wrath, and in great indignation. ^5

I will strike the inhabitants of this city, both man and animal: they shall die of a great pestilence. ^6

Afterward, says Yahweh, I will deliver [[people/Mattaniah|Zedekiah]] king of Judah, and his servants, and the people, even such as are left in this city from the pestilence, from the sword, and from the famine, into the hand of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon, and into the hand of their enemies, and into the hand of those who seek their life: and he shall strike them with the edge of the sword; he shall not spare them, neither have pity, nor have mercy. ^7

To this people you shall say, Thus says Yahweh:  Behold, I set before you the way of life and the way of death. ^8

He who remains in this city shall die by the sword, and by the famine, and by the pestilence; but he who goes out, and passes over to the Chaldeans who besiege you, he shall live, and his life shall be to him for a prey. ^9

For I have set my face on this city for evil, and not for good, says Yahweh:  it shall be given into the hand of the king of Babylon, and he shall burn it with fire. ^10

Touching the house of the king of Judah, hear you the word of Yahweh: ^11

House of [[people/David|David]], thus says Yahweh, Execute justice in the morning, and deliver him who is robbed out of the hand of the oppressor, lest my wrath go forth like fire, and burn so that none can quench it, because of the evil of your doings. ^12

Behold, I am against you, O inhabitant of the valley, [and] of the rock of the plain, says Yahweh; you that say, Who shall come down against us? or who shall enter into our habitations? ^13

I will punish you according to the fruit of your doings, says Yahweh; and I will kindle a fire in her forest, and it shall devour all that is round about her. ^14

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