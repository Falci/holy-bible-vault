---
type: chapter
book: Numbers 
book_id: 4 
chapter: 21
verses: 35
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
## Chapter 21
The Canaanite, the king of Arad, who lived in the South, heard tell that Israel came by the way of Atharim; and he fought against Israel, and took some of them captive. ^1

Israel vowed a vow to Yahweh, and said, If you will indeed deliver this people into my hand, then I will utterly destroy their cities. ^2

Yahweh listened to the voice of Israel, and delivered up the Canaanites; and they utterly destroyed them and their cities: and the name of the place was called Hormah. ^3

They traveled from Mount Hor by the way to the Red Sea{or, Sea of Reeds}, to compass the land of Edom:  and the soul of the people was much discouraged because of the way. ^4

The people spoke against [[people/YHVH|God]], and against [[people/Moses|Moses]], Why have you brought us up out of Egypt to die in the wilderness? for there is no bread, and there is no water; and our soul loathes this light bread. ^5

Yahweh sent fiery serpents among the people, and they bit the people; and much people of [[people/Jacob|Israel]] died. ^6

The people came to [[people/Moses|Moses]], and said, We have sinned, because we have spoken against Yahweh, and against you; pray to Yahweh, that he take away the serpents from us. Moses prayed for the people. ^7

Yahweh said to [[people/Moses|Moses]], Make you a fiery serpent, and set it on a standard:  and it shall happen, that everyone who is bitten, when he sees it, shall live. ^8

[[people/Moses|Moses]] made a serpent of brass, and set it on the standard: and it happened, that if a serpent had bitten any man, when he looked to the serpent of brass, he lived. ^9

The children of [[people/Jacob|Israel]] traveled, and encamped in Oboth. ^10

They traveled from Oboth, and encamped at Iyeabarim, in the wilderness which is before Moab, toward the sunrise. ^11

From there they traveled, and encamped in the valley of Zered. ^12

From there they traveled, and encamped on the other side of the Arnon, which is in the wilderness, that comes out of the border of the Amorites:  for the Arnon is the border of Moab, between Moab and the Amorites. ^13

Therefore it is said in the book of the Wars of Yahweh, "Vaheb in Suphah, the valleys of the Arnon, ^14

the slope of the valleys that incline toward the dwelling of Ar, leans on the border of Moab." ^15

From there they traveled to Beer:  that is the well of which Yahweh said to [[people/Moses|Moses]], Gather the people together, and I will give them water. ^16

Then sang Israel this song:  "Spring up, well; sing to it: ^17

the well, which the princes dug, which the nobles of the people dug, with the scepter, and with their poles." From the wilderness [they traveled] to Mattanah; ^18

and from Mattanah to Nahaliel; and from Nahaliel to Bamoth; ^19

and from Bamoth to the valley that is in the field of Moab, to the top of Pisgah, which looks down on the desert. ^20

Israel sent messengers to [[people/Sihon|Sihon]] king of the Amorites, saying, ^21

Let me pass through your land:  we will not turn aside into field, or into vineyard; we will not drink of the water of the wells: we will go by the king's highway, until we have passed your border. ^22

[[people/Sihon|Sihon]] would not allow Israel to pass through his border: but Sihon gathered all his people together, and went out against Israel into the wilderness, and came to Jahaz; and he fought against Israel. ^23

Israel struck him with the edge of the sword, and possessed his land from the Arnon to the Jabbok, even to the children of [[people/Ben-ammi|Ammon]]; for the border of the children of Ammon was strong. ^24

Israel took all these cities:  and Israel lived in all the cities of the Amorites, in Heshbon, and in all the towns of it. ^25

For Heshbon was the city of [[people/Sihon|Sihon]] the king of the Amorites, who had fought against the former king of Moab, and taken all his land out of his hand, even to the Arnon. ^26

Therefore those who speak in proverbs say, "Come to Heshbon. Let the city of [[people/Sihon|Sihon]] be built and established; ^27

for a fire has gone out of Heshbon, a flame from the city of [[people/Sihon|Sihon]]. It has devoured Ar of Moab, The lords of the high places of the Arnon. ^28

Woe to you, Moab!  You are undone, people of Chemosh!  He has given his sons as fugitives, and his daughters into captivity, to [[people/Sihon|Sihon]] king of the Amorites. ^29

We have shot at them.  Heshbon has perished even to Dibon. We have laid waste even to Nophah, Which reaches to Medeba." ^30

Thus Israel lived in the land of the Amorites. ^31

[[people/Moses|Moses]] sent to spy out Jazer; and they took the towns of it, and drove out the Amorites who were there. ^32

They turned and went up by the way of Bashan:  and [[people/Og|Og]] the king of Bashan went out against them, he and all his people, to battle at Edrei. ^33

Yahweh said to [[people/Moses|Moses]], Don't fear him:  for I have delivered him into your hand, and all his people, and his land; and you shall do to him as you did to [[people/Sihon|Sihon]] king of the Amorites, who lived at Heshbon. ^34

So they struck him, and his sons and all his people, until there was none left him remaining:  and they possessed his land. ^35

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