---
type: chapter
book: Numbers 
book_id: 4 
chapter: 12
verses: 16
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
## Chapter 12
[[people/Miriam|Miriam]] and [[people/Aaron|Aaron]] spoke against [[people/Moses|Moses]] because of the Cushite woman whom he had married; for he had married a Cushite woman. ^1

They said, Has Yahweh indeed spoken only with [[people/Moses|Moses]]?  Hasn't he spoken also with us?  Yahweh heard it. ^2

Now the man [[people/Moses|Moses]] was very humble, above all the men who were on the surface of the earth. ^3

Yahweh spoke suddenly to [[people/Moses|Moses]], and to [[people/Aaron|Aaron]], and to [[people/Miriam|Miriam]], Come out you three to the tent of meeting. They three came out. ^4

Yahweh came down in a pillar of cloud, and stood at the door of the Tent, and called [[people/Aaron|Aaron]] and [[people/Miriam|Miriam]]; and they both came forth. ^5

He said, Hear now my words:  if there be a prophet among you, I Yahweh will make myself known to him in a vision, I will speak with him in a dream. ^6

My servant [[people/Moses|Moses]] is not so; he is faithful in all my house: ^7

with him will I speak mouth to mouth, even manifestly, and not in dark speeches; and the form of Yahweh shall he see: why then were you not afraid to speak against my servant, against [[people/Moses|Moses]]? ^8

The anger of Yahweh was kindled against them; and he departed. ^9

The cloud removed from over the Tent; and behold, [[people/Miriam|Miriam]] was leprous, as [white as] snow:  and [[people/Aaron|Aaron]] looked at Miriam, and behold, she was leprous. ^10

[[people/Aaron|Aaron]] said to [[people/Moses|Moses]], Oh, my lord, please don't lay sin on us, for that we have done foolishly, and for that we have sinned. ^11

Let her not, I pray, be as one dead, of whom the flesh is half consumed when he comes out of his mother's womb. ^12

[[people/Moses|Moses]] cried to Yahweh, saying, Heal her, [[people/YHVH|God]], I beg you. ^13

Yahweh said to [[people/Moses|Moses]], If her father had but spit in her face, shouldn't she be ashamed seven days? let her be shut up outside of the camp seven days, and after that she shall be brought in again. ^14

[[people/Miriam|Miriam]] was shut up outside of the camp seven days: and the people didn't travel until Miriam was brought in again. ^15

Afterward the people traveled from Hazeroth, and encamped in the wilderness of Paran. ^16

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