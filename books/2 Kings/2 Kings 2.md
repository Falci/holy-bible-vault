---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 2
verses: 25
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
## Chapter 2
It happened, when Yahweh would take up [[people/Elijah|Elijah]] by a whirlwind into heaven, that Elijah went with [[people/Elisha|Elisha]] from Gilgal. ^1

[[people/Elijah|Elijah]] said to [[people/Elisha|Elisha]], Please wait here, for Yahweh has sent me as far as Bethel.  Elisha said, As Yahweh lives, and as your soul lives, I will not leave you.  So they went down to Bethel. ^2

The sons of the prophets who were at Bethel came forth to [[people/Elisha|Elisha]], and said to him, "Do you know that Yahweh will take away your master from your head today?"  He said, "Yes, I know it; hold your peace." ^3

[[people/Elijah|Elijah]] said to him, [[people/Elisha|Elisha]], please wait here, for Yahweh has sent me to Jericho.  He said, As Yahweh lives, and as your soul lives, I will not leave you.  So they came to Jericho. ^4

The sons of the prophets who were at Jericho came near to [[people/Elisha|Elisha]], and said to him, "Do you know that Yahweh will take away your master from your head today?"  He answered, "Yes, I know it. Hold your peace." ^5

[[people/Elijah|Elijah]] said to him, "Please wait here, for Yahweh has sent me to the Jordan."  He said, "As Yahweh lives, and as your soul lives, I will not leave you."  They two went on. ^6

Fifty men of the sons of the prophets went, and stood over against them afar off:  and they two stood by the Jordan. ^7

[[people/Elijah|Elijah]] took his mantle, and wrapped it together, and struck the waters, and they were divided here and there, so that they two went over on dry ground. ^8

It happened, when they had gone over, that [[people/Elijah|Elijah]] said to [[people/Elisha|Elisha]], Ask what I shall do for you, before I am taken from you. Elisha said, please let a double portion of your spirit be on me. ^9

He said, You have asked a hard thing:  [nevertheless], if you see me when I am taken from you, it shall be so to you; but if not, it shall not be so. ^10

It happened, as they still went on, and talked, that behold, [there appeared] a chariot of fire, and horses of fire, which parted them both apart; and [[people/Elijah|Elijah]] went up by a whirlwind into heaven. ^11

[[people/Elisha|Elisha]] saw it, and he cried, My father, my father, the chariots of Israel and the horsemen of it!  He saw him no more: and he took hold of his own clothes, and tore them in two pieces. ^12

He took up also the mantle of [[people/Elijah|Elijah]] that fell from him, and went back, and stood by the bank of the Jordan. ^13

He took the mantle of [[people/Elijah|Elijah]] that fell from him, and struck the waters, and said, Where is Yahweh, the [[people/YHVH|God of Elijah]]? and when he also had struck the waters, they were divided here and there; and [[people/Elisha|Elisha]] went over. ^14

When the sons of the prophets who were at Jericho over against him saw him, they said, The spirit of [[people/Elijah|Elijah]] does rest on [[people/Elisha|Elisha]]. They came to meet him, and bowed themselves to the ground before him. ^15

They said to him, See now, there are with your servants fifty strong men; let them go, we pray you, and seek your master, lest the Spirit of Yahweh has taken him up, and cast him on some mountain, or into some valley. He said, You shall not send. ^16

When they urged him until he was ashamed, he said, Send. They sent therefore fifty men; and they sought three days, but didn't find him. ^17

They came back to him, while he stayed at Jericho; and he said to them, "Didn't I tell you, 'Don't go?'" ^18

The men of the city said to [[people/Elisha|Elisha]], Behold, we pray you, the situation of this city is pleasant, as my lord sees: but the water is bad, and the land miscarries. ^19

He said, Bring me a new jar, and put salt therein. They brought it to him. ^20

He went forth to the spring of the waters, and cast salt therein, and said, Thus says Yahweh, I have healed these waters; there shall not be from there any more death or miscarrying. ^21

So the waters were healed to this day, according to the word of [[people/Elisha|Elisha]] which he spoke. ^22

He went up from there to Bethel; and as he was going up by the way, some youths came out of the city and mocked him, and said to him, Go up, you baldy; go up, you baldhead. ^23

He looked behind him and saw them, and cursed them in the name of Yahweh.  Two female bears came out of the woods, and mauled forty-two of those youths. ^24

He went from there to Mount Carmel, and from there he returned to Samaria. ^25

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