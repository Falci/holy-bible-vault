---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 35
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
## Chapter 35
The word which came to [[people/Jeremiah_6|Jeremiah]] from Yahweh in the days of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah, saying, ^1

Go to the house of the Rechabites, and speak to them, and bring them into the house of Yahweh, into one of the chambers, and give them wine to drink. ^2

Then I took [[people/Jaazaniah_2|Jaazaniah]] the son of [[people/Jeremiah_8|Jeremiah]], the son of [[people/Habazziniah|Habazziniah]], and his brothers, and all his sons, and the whole house of the Rechabites; ^3

and I brought them into the house of Yahweh, into the chamber of the sons of [[people/Hanan_8|Hanan]] the son of [[people/Igdaliah|Igdaliah]], the [[people/Igdaliah|man of God]], which was by the chamber of the princes, which was above the chamber of [[people/Maaseiah|Maaseiah]] the son of Shallum, the keeper of the threshold. ^4

I set before the sons of the house of the Rechabites bowls full of wine, and cups; and I said to them, Drink you wine. ^5

But they said, We will drink no wine; for [[people/Jehonadab|Jonadab]] the son of [[people/Rechab_2|Rechab]], our father, commanded us, saying, You shall drink no wine, neither you, nor your sons, forever: ^6

neither shall you build house, nor sow seed, nor plant vineyard, nor have any; but all your days you shall dwell in tents; that you may live many days in the land in which you sojourn. ^7

We have obeyed the voice of [[people/Jehonadab|Jonadab]] the son of [[people/Rechab_2|Rechab]], our father, in all that he charged us, to drink no wine all our days, we, our wives, our sons, or our daughters; ^8

nor to build houses for us to dwell in; neither have we vineyard, nor field, nor seed: ^9

but we have lived in tents, and have obeyed, and done according to all that [[people/Jehonadab|Jonadab]] our father commanded us. ^10

But it happened, when [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon came up into the land, that we said, Come, and let us go to Jerusalem for fear of the army of the Chaldeans, and for fear of the army of the Syrians; so we dwell at Jerusalem. ^11

Then came the word of Yahweh to [[people/Jeremiah_6|Jeremiah]], saying, ^12

Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Go, and tell the men of Judah and the inhabitants of Jerusalem, Will you not receive instruction to listen to my words? says Yahweh. ^13

The words of [[people/Jehonadab|Jonadab]] the son of [[people/Rechab_2|Rechab]], that he commanded his sons, not to drink wine, are performed; and to this day they drink none, for they obey their father's commandment: but I have spoken to you, rising up early and speaking; and you have not listened to me. ^14

I have sent also to you all my servants the prophets, rising up early and sending them, saying, Return you now every man from his evil way, and amend your doings, and don't go after other gods to serve them, and you shall dwell in the land which I have given to you and to your fathers: but you have not inclined your ear, nor listened to me. ^15

Because the sons of [[people/Jehonadab|Jonadab]] the son of [[people/Rechab_2|Rechab]] have performed the commandment of their father which he commanded them, but this people has not listened to me; ^16

therefore thus says Yahweh, the God of Armies, the [[people/YHVH|God of Israel]]:  Behold, I will bring on Judah and on all the inhabitants of Jerusalem all the evil that I have pronounced against them; because I have spoken to them, but they have not heard; and I have called to them, but they have not answered. ^17

[[people/Jeremiah_6|Jeremiah]] said to the house of the Rechabites, Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Because you have obeyed the commandment of [[people/Jehonadab|Jonadab]] your father, and kept all his precepts, and done according to all that he commanded you; ^18

therefore thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  [[people/Jehonadab|Jonadab]] the son of [[people/Rechab_2|Rechab]] shall not want a man to stand before me forever. ^19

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