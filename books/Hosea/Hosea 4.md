---
type: chapter
book: Hosea 
book_id: 28 
chapter: 4
verses: 19
---
# Hosea 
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
## Chapter 4
Hear the word of Yahweh, you children of [[people/Jacob|Israel]]; for Yahweh has a charge against the inhabitants of the land: "Indeed there is no truth, nor goodness, nor knowledge of [[people/YHVH|God]] in the land. ^1

There is cursing, lying, murder, stealing, and committing adultery; they break boundaries, and bloodshed causes bloodshed. ^2

Therefore the land will mourn, and everyone who dwells therein will waste away.  all living things in her, even the animals of the field and the birds of the sky; yes, the fish of the sea also die. ^3

"Yet let no man bring a charge, neither let any man accuse; For your people are like those who bring charges against a priest. ^4

You will stumble in the day, and the prophet will also stumble with you in the night; and I will destroy your mother. ^5

My people are destroyed for lack of knowledge. Because you have rejected knowledge, I will also reject you, that you may be no priest to me.  Because you have forgotten your [[people/YHVH|God]]'s law, I will also forget your children. ^6

As they were multiplied, so they sinned against me. I will change their glory into shame. ^7

They feed on the sin of my people, and set their heart on their iniquity. ^8

It will be, like people, like priest; and I will punish them for their ways, and will repay them for their deeds. ^9

They will eat, and not have enough.  They will play the prostitute, and will not increase; because they have abandoned giving to Yahweh. ^10

Prostitution, wine, and new wine take away understanding. ^11

My people consult with their wooden idol, and answer to a stick of wood.  Indeed the spirit of prostitution has led them astray, and they have been unfaithful to their [[people/YHVH|God]]. ^12

They sacrifice on the tops of the mountains, and burn incense on the hills, under oaks and poplars and terebinths, because its shade is good.  Therefore your daughters play the prostitute, and your brides commit adultery. ^13

I will not punish your daughters when they play the prostitute, nor your brides when they commit adultery; because the men consort with prostitutes, and they sacrifice with the shrine prostitutes; so the people without understanding will come to ruin. ^14

"Though you, Israel, play the prostitute, yet don't let Judah offend; and don't come to Gilgal, neither go up to Beth Aven, nor swear, 'As Yahweh lives.' ^15

For Israel has behaved extremely stubbornly, like a stubborn heifer. Then how will Yahweh feed them like a lamb in a meadow. ^16

Ephraim is joined to idols.  Leave him alone! ^17

Their drink has become sour.  They play the prostitute continually. Her rulers dearly love their shameful way. ^18

The wind has wrapped her up in its wings; and they shall be disappointed because of their sacrifices. ^19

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