---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 13
verses: 27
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
## Chapter 13
Thus says Yahweh to me, Go, and buy you a linen belt, and put it on your waist, and don't put it in water. ^1

So I bought a belt according to the word of Yahweh, and put it on my waist. ^2

The word of Yahweh came to me the second time, saying, ^3

Take the belt that you have bought, which is on your waist, and arise, go to the Euphrates, and hide it there in a cleft of the rock. ^4

So I went, and hid it by the Euphrates, as Yahweh commanded me. ^5

It happened after many days, that Yahweh said to me, Arise, go to the Euphrates, and take the belt from there, which I commanded you to hide there. ^6

Then I went to the Euphrates, and dug, and took the belt from the place where I had hid it; and behold, the belt was marred, it was profitable for nothing. ^7

Then the word of Yahweh came to me, saying, ^8

Thus says Yahweh, After this manner will I mar the pride of Judah, and the great pride of Jerusalem. ^9

This evil people, who refuse to hear my words, who walk in the stubbornness of their heart, and are gone after other gods to serve them, and to worship them, shall even be as this belt, which is profitable for nothing. ^10

For as the belt cleaves to the waist of a man, so have I caused to cleave to me the whole house of [[people/Jacob|Israel]] and the whole house of [[people/Judah|Judah]], says Yahweh; that they may be to me for a people, and for a name, and for a praise, and for a glory: but they would not hear. ^11

Therefore you shall speak to them this word:  Thus says Yahweh, the God of Israel, Every bottle shall be filled with wine: and they shall tell you, Do we not certainly know that every bottle shall be filled with wine? ^12

Then shall you tell them, Thus says Yahweh, Behold, I will fill all the inhabitants of this land, even the kings who sit on [[people/David|David]]'s throne, and the priests, and the prophets, and all the inhabitants of Jerusalem, with drunkenness. ^13

I will dash them one against another, even the fathers and the sons together, says Yahweh:  I will not pity, nor spare, nor have compassion, that I should not destroy them. ^14

Hear you, and give ear; don't be proud; for Yahweh has spoken. ^15

Give glory to Yahweh your God, before he cause darkness, and before your feet stumble on the dark mountains, and, while you look for light, he turn it into the shadow of death, and make it gross darkness. ^16

But if you will not hear it, my soul shall weep in secret for [your] pride; and my eye shall weep sore, and run down with tears, because Yahweh's flock is taken captive. ^17

Say you to the king and to the queen mother, Humble yourselves, sit down; for your headdresses are come down, even the crown of your glory. ^18

The cities of the South are shut up, and there is none to open them: Judah is carried away captive, all of it; it is wholly carried away captive. ^19

Lift up your eyes, and see those who come from the north: where is the flock that was given you, your beautiful flock? ^20

What will you say, when he shall set over you as head those whom you have yourself taught to be friends to you? shall not sorrows take hold of you, as of a woman in travail? ^21

If you say in your heart, Why are these things come on me? for the greatness of your iniquity are your skirts uncovered, and your heels suffer violence. ^22

Can the Ethiopian change his skin, or the leopard his spots? then may you also do good, who are accustomed to do evil. ^23

Therefore will I scatter them, as the stubble that passes away, by the wind of the wilderness. ^24

This is your lot, the portion measured to you from me, says Yahweh; because you have forgotten me, and trusted in falsehood. ^25

Therefore will I also uncover your skirts on your face, and your shame shall appear. ^26

I have seen your abominations, even your adulteries, and your neighing, the lewdness of your prostitution, on the hills in the field.  Woe to you, Jerusalem! you will not be made clean; how long shall it yet be? ^27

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