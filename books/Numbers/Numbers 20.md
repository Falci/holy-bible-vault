---
type: chapter
book: Numbers 
book_id: 4 
chapter: 20
verses: 29
---
# Numbers 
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
## Chapter 20
The children of [[people/Jacob|Israel]], even the whole congregation, came into the wilderness of Zin in the first month: and the people abode in Kadesh; and [[people/Miriam|Miriam]] died there, and was buried there. ^1

There was no water for the congregation:  and they assembled themselves together against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]]. ^2

The people strove with [[people/Moses|Moses]], and spoke, saying, Would that we had died when our brothers died before Yahweh! ^3

Why have you brought the assembly of Yahweh into this wilderness, that we should die there, we and our animals? ^4

Why have you made us to come up out of Egypt, to bring us in to this evil place? it is no place of seed, or of figs, or of vines, or of pomegranates; neither is there any water to drink. ^5

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] went from the presence of the assembly to the door of the tent of meeting, and fell on their faces: and the glory of Yahweh appeared to them. ^6

Yahweh spoke to [[people/Moses|Moses]], saying, ^7

Take the rod, and assemble the congregation, you, and [[people/Aaron|Aaron]] your brother, and speak you to the rock before their eyes, that it give forth its water; and you shall bring forth to them water out of the rock; so you shall give the congregation and their livestock drink. ^8

[[people/Moses|Moses]] took the rod from before Yahweh, as he commanded him. ^9

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] gathered the assembly together before the rock, and he said to them, Hear now, you rebels; shall we bring you forth water out of this rock? ^10

[[people/Moses|Moses]] lifted up his hand, and struck the rock with his rod twice: and water came forth abundantly, and the congregation drank, and their livestock. ^11

Yahweh said to [[people/Moses|Moses]] and [[people/Aaron|Aaron]], Because you didn't believe in me, to sanctify me in the eyes of the children of [[people/Jacob|Israel]], therefore you shall not bring this assembly into the land which I have given them. ^12

These are the waters of Meribah; because the children of [[people/Jacob|Israel]] strove with Yahweh, and he was sanctified in them. ^13

[[people/Moses|Moses]] sent messengers from Kadesh to the king of Edom, Thus says your brother [[people/Jacob|Israel]], You know all the travail that has happened to us: ^14

how our fathers went down into Egypt, and we lived in Egypt a long time; and the Egyptians dealt ill with us, and our fathers: ^15

and when we cried to Yahweh, he heard our voice, and sent an angel, and brought us forth out of Egypt:  and behold, we are in Kadesh, a city in the uttermost of your border. ^16

Please let us pass through your land:  we will not pass through field or through vineyard, neither will we drink of the water of the wells:  we will go along the king's highway; we will not turn aside to the right hand nor to the left, until we have passed your border. ^17

Edom said to him, You shall not pass through me, lest I come out with the sword against you. ^18

The children of [[people/Jacob|Israel]] said to him, We will go up by the highway; and if we drink of your water, I and my livestock, then will I give the price of it:  let me only, without [doing] anything [else], pass through on my feet. ^19

He said, You shall not pass through.  Edom came out against him with much people, and with a strong hand. ^20

Thus Edom refused to give Israel passage through his border: why Israel turned away from him. ^21

They traveled from Kadesh:  and the children of [[people/Jacob|Israel]], even the whole congregation, came to Mount Hor. ^22

Yahweh spoke to [[people/Moses|Moses]] and [[people/Aaron|Aaron]] in Mount Hor, by the border of the land of Edom, saying, ^23

[[people/Aaron|Aaron]] shall be gathered to his people; for he shall not enter into the land which I have given to the children of [[people/Jacob|Israel]], because you rebelled against my word at the waters of Meribah. ^24

Take [[people/Aaron|Aaron]] and [[people/Eleazar|Eleazar]] his son, and bring them up to Mount Hor; ^25

and strip [[people/Aaron|Aaron]] of his garments, and put them on [[people/Eleazar|Eleazar]] his son: and Aaron shall be gathered [to his people], and shall die there. ^26

[[people/Moses|Moses]] did as Yahweh commanded:  and they went up into Mount Hor in the sight of all the congregation. ^27

[[people/Moses|Moses]] stripped [[people/Aaron|Aaron]] of his garments, and put them on [[people/Eleazar|Eleazar]] his son; and Aaron died there on the top of the mountain: and Moses and Eleazar came down from the mountain. ^28

When all the congregation saw that [[people/Aaron|Aaron]] was dead, they wept for Aaron thirty days, even all the house of [[people/Jacob|Israel]]. ^29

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