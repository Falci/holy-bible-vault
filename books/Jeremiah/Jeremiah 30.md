---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 30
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
## Chapter 30
The word that came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, saying, ^1

Thus speaks Yahweh, the God of Israel, saying, Write you all the words that I have spoken to you in a book. ^2

For, behold, the days come, says Yahweh, that I will turn again the captivity of my people Israel and Judah, says Yahweh; and I will cause them to return to the land that I gave to their fathers, and they shall possess it. ^3

These are the words that Yahweh spoke concerning Israel and concerning Judah. ^4

For thus says Yahweh:  We have heard a voice of trembling, of fear, and not of peace. ^5

Ask now, and see whether a man does travail with child: why do I see every man with his hands on his waist, as a woman in travail, and all faces are turned into paleness? ^6

Alas! for that day is great, so that none is like it: it is even the time of [[people/Jacob|Jacob]]'s trouble; but he shall be saved out of it. ^7

It shall come to pass in that day, says Yahweh of Armies, that I will break his yoke from off your neck, and will burst your bonds; and strangers shall no more make him their bondservant; ^8

but they shall serve Yahweh their God, and [[people/David|David]] their king, whom I will raise up to them. ^9

Therefore don't you be afraid, O [[people/Jacob|Jacob]] my servant, says Yahweh; neither be dismayed, [[people/Jacob|Israel]]:  for, behold, I will save you from afar, and your seed from the land of their captivity; and Jacob shall return, and shall be quiet and at ease, and none shall make him afraid. ^10

For I am with you, says Yahweh, to save you:  for I will make a full end of all the nations where I have scattered you, but I will not make a full end of you; but I will correct you in measure, and will in no way leave you unpunished. ^11

For thus says Yahweh, Your hurt is incurable, and your wound grievous. ^12

There is none to plead your cause, that you may be bound up: you have no healing medicines. ^13

All your lovers have forgotten you; they don't seek you: for I have wounded you with the wound of an enemy, with the chastisement of a cruel one, for the greatness of your iniquity, because your sins were increased. ^14

Why cry you for your hurt? your pain is incurable: for the greatness of your iniquity, because your sins were increased, I have done these things to you. ^15

Therefore all those who devour you shall be devoured; and all your adversaries, everyone of them, shall go into captivity; and those who despoil you shall be a spoil, and all who prey on you will I give for a prey. ^16

For I will restore health to you, and I will heal you of your wounds, says Yahweh; because they have called you an outcast, [saying], It is Zion, whom no man seeks after. ^17

Thus says Yahweh:  Behold, I will turn again the captivity of [[people/Jacob|Jacob]]'s tents, and have compassion on his dwelling places; and the city shall be built on its own hill, and the palace shall be inhabited after its own manner. ^18

Out of them shall proceed thanksgiving and the voice of those who make merry:  and I will multiply them, and they shall not be few; I will also glorify them, and they shall not be small. ^19

Their children also shall be as before, and their congregation shall be established before me; and I will punish all who oppress them. ^20

Their prince shall be of themselves, and their ruler shall proceed from the midst of them; and I will cause him to draw near, and he shall approach to me:  for who is he who has had boldness to approach to me? says Yahweh. ^21

You shall be my people, and I will be your [[people/YHVH|God]]. ^22

Behold, the storm of Yahweh, [even his] wrath, is gone forth, a sweeping storm:  it shall burst on the head of the wicked. ^23

The fierce anger of Yahweh shall not return, until he has executed, and until he have performed the intents of his heart: in the latter days you shall understand it. ^24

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