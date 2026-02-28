---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 11
verses: 23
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
## Chapter 11
The word that came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, saying, ^1

Hear you the words of this covenant, and speak to the men of Judah, and to the inhabitants of Jerusalem; ^2

and say you to them, Thus says Yahweh, the God of Israel:  Cursed be the man who doesn't hear the words of this covenant, ^3

which I commanded your fathers in the day that I brought them forth out of the land of Egypt, out of the iron furnace, saying, Obey my voice, and do them, according to all which I command you: so shall you be my people, and I will be your [[people/YHVH|God]]; ^4

that I may establish the oath which I swore to your fathers, to give them a land flowing with milk and honey, as at this day. Then answered I, and said, Amen, Yahweh. ^5

Yahweh said to me, Proclaim all these words in the cities of Judah, and in the streets of Jerusalem, saying, Hear you the words of this covenant, and do them. ^6

For I earnestly protested to your fathers in the day that I brought them up out of the land of Egypt, even to this day, rising early and protesting, saying, Obey my voice. ^7

Yet they didn't obey, nor turn their ear, but walked everyone in the stubbornness of their evil heart: therefore I brought on them all the words of this covenant, which I commanded them to do, but they didn't do them. ^8

Yahweh said to me, A conspiracy is found among the men of Judah, and among the inhabitants of Jerusalem. ^9

They are turned back to the iniquities of their forefathers, who refused to hear my words; and they are gone after other gods to serve them:  the house of [[people/Jacob|Israel]] and the house of [[people/Judah|Judah]] have broken my covenant which I made with their fathers. ^10

Therefore thus says Yahweh, Behold, I will bring evil on them, which they shall not be able to escape; and they shall cry to me, but I will not listen to them. ^11

Then shall the cities of Judah and the inhabitants of Jerusalem go and cry to the gods to which they offer incense: but they will not save them at all in the time of their trouble. ^12

For according to the number of your cities are your gods, Judah; and according to the number of the streets of Jerusalem have you set up altars to the shameful thing, even altars to burn incense to Baal. ^13

Therefore don't you pray for this people, neither lift up cry nor prayer for them; for I will not hear them in the time that they cry to me because of their trouble. ^14

What has my beloved to do in my house, seeing she has worked lewdness [with] many, and the holy flesh is passed from you? when you do evil, then you rejoice. ^15

Yahweh called your name, A green olive tree, beautiful with goodly fruit:  with the noise of a great tumult he has kindled fire on it, and the branches of it are broken. ^16

For Yahweh of Armies, who planted you, has pronounced evil against you, because of the evil of the house of Israel and of the house of Judah, which they have worked for themselves in provoking me to anger by offering incense to Baal. ^17

Yahweh gave me knowledge of it, and I knew it:  then you shown me their doings. ^18

But I was like a gentle lamb that is led to the slaughter; and I didn't know that they had devised devices against me, [saying], Let us destroy the tree with the fruit of it, and let us cut him off from the land of the living, that his name may be no more remembered. ^19

But, Yahweh of Armies, who judges righteously, who tests the heart and the mind, I shall see your vengeance on them; for to you have I revealed my cause. ^20

Therefore thus says Yahweh concerning the men of Anathoth, who seek your life, saying, You shall not prophesy in the name of Yahweh, that you not die by our hand; ^21

therefore thus says Yahweh of Armies, Behold, I will punish them: the young men shall die by the sword; their sons and their daughters shall die by famine; ^22

and there shall be no remnant to them:  for I will bring evil on the men of Anathoth, even the year of their visitation. ^23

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