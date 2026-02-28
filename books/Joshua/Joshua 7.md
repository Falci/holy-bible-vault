---
type: chapter
book: Joshua 
book_id: 6 
chapter: 7
verses: 26
---
# Joshua 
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
## Chapter 7
But the children of [[people/Jacob|Israel]] committed a trespass in the devoted thing; for [[people/Achan|Achan]], the son of [[people/Carmi_2|Carmi]], the son of [[people/Zabdi|Zabdi]], the son of [[people/Zerah_3|Zerah]], of the tribe of [[people/Judah|Judah]], took of the devoted thing: and the anger of Yahweh was kindled against the children of Israel. ^1

[[people/Joshua|Joshua]] sent men from Jericho to Ai, which is beside Beth Aven, on the east side of Bethel, and spoke to them, saying, Go up and spy out the land.  The men went up and spied out Ai. ^2

They returned to [[people/Joshua|Joshua]], and said to him, Don't let all the people go up; but let about two or three thousand men go up and strike Ai; don't make all the people to toil there; for they are but few. ^3

So there went up there of the people about three thousand men: and they fled before the men of Ai. ^4

The men of Ai struck of them about thirty-six men; and they chased them [from] before the gate even to Shebarim, and struck them at the descent; and the hearts of the people melted, and became as water. ^5

[[people/Joshua|Joshua]] tore his clothes, and fell to the earth on his face before the ark of Yahweh until the evening, he and the elders of Israel; and they put dust on their heads. ^6

[[people/Joshua|Joshua]] said, Alas, Lord Yahweh, why have you at all brought this people over the Jordan, to deliver us into the hand of the Amorites, to cause us to perish? would that we had been content and lived beyond the Jordan! ^7

Oh, [[people/YHVH|Lord]], what shall I say, after that Israel has turned their backs before their enemies! ^8

For the Canaanites and all the inhabitants of the land will hear of it, and will compass us round, and cut off our name from the earth:  and what will you do for your great name? ^9

Yahweh said to [[people/Joshua|Joshua]], Get you up; why are you thus fallen on your face? ^10

Israel has sinned; yes, they have even transgressed my covenant which I commanded them:  yes, they have even taken of the devoted thing, and have also stolen, and dissembled also; and they have even put it among their own stuff. ^11

Therefore the children of [[people/Jacob|Israel]] can't stand before their enemies; they turn their backs before their enemies, because they are become accursed:  I will not be with you any more, except you destroy the devoted thing from among you. ^12

Up, sanctify the people, and say, Sanctify yourselves against tomorrow:  for thus says Yahweh, the God of Israel, There is a devoted thing in the midst of you, Israel; you can not stand before your enemies, until you take away the devoted thing from among you. ^13

In the morning therefore you shall be brought near by your tribes: and it shall be, that the tribe which Yahweh takes shall come near by families; and the family which Yahweh shall take shall come near by households; and the household which Yahweh shall take shall come near man by man. ^14

It shall be, that he who is taken with the devoted thing shall be burnt with fire, he and all that he has; because he has transgressed the covenant of Yahweh, and because he has done folly in Israel. ^15

So [[people/Joshua|Joshua]] rose up early in the morning, and brought Israel near by their tribes; and the tribe of [[people/Judah|Judah]] was taken: ^16

and he brought near the family of [[people/Judah|Judah]]; and he took the family of the Zerahites:  and he brought near the family of the Zerahites man by man; and [[people/Zabdi|Zabdi]] was taken: ^17

and he brought near his household man by man; and [[people/Achan|Achan]], the son of [[people/Carmi_2|Carmi]], the son of [[people/Zabdi|Zabdi]], the son of [[people/Zerah_3|Zerah]], of the tribe of [[people/Judah|Judah]], was taken. ^18

[[people/Joshua|Joshua]] said to [[people/Achan|Achan]], My son, please give glory to Yahweh, the God of Israel, and make confession to him; and tell me now what you have done; don't hide it from me. ^19

[[people/Achan|Achan]] answered [[people/Joshua|Joshua]], and said, Of a truth I have sinned against Yahweh, the God of Israel, and thus and thus have I done: ^20

when I saw among the spoil a goodly Babylonian mantle, and two hundred shekels of silver, and a wedge of gold of fifty shekels weight, then I coveted them, and took them; and, behold, they are hid in the earth in the midst of my tent, and the silver under it. ^21

So [[people/Joshua|Joshua]] sent messengers, and they ran to the tent; and, behold, it was hid in his tent, and the silver under it. ^22

They took them from the midst of the tent, and brought them to [[people/Joshua|Joshua]], and to all the children of [[people/Jacob|Israel]]; and they laid them down before Yahweh. ^23

[[people/Joshua|Joshua]], and all Israel with him, took [[people/Achan|Achan]] the son of [[people/Zerah_3|Zerah]], and the silver, and the mantle, and the wedge of gold, and his sons, and his daughters, and his oxen, and his donkeys, and his sheep, and his tent, and all that he had: and they brought them up to the valley of Achor. ^24

[[people/Joshua|Joshua]] said, Why have you troubled us?  Yahweh shall trouble you this day.  All Israel stoned him with stones; and they burned them with fire, and stoned them with stones. ^25

They raised over him a great heap of stones, to this day; and Yahweh turned from the fierceness of his anger. Therefore the name of that place was called "The valley of Achor" to this day. ^26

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