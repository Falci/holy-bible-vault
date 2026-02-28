---
type: chapter
book: Exodus 
book_id: 2 
chapter: 12
verses: 51
---
# Exodus 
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
Yahweh spoke to [[people/Moses|Moses]] and [[people/Aaron|Aaron]] in the land of Egypt, saying, ^1

"This month shall be to you the beginning of months. It shall be the first month of the year to you. ^2

Speak to all the congregation of [[people/Jacob|Israel]], saying, 'On the tenth day of this month, they shall take to them every man a lamb, according to their fathers' houses, a lamb for a household; ^3

and if the household be too little for a lamb, then he and his neighbor next to his house shall take one according to the number of the souls; according to what everyone can eat you shall make your count for the lamb. ^4

Your lamb shall be without blemish, a male a year old. You shall take it from the sheep, or from the goats: ^5

and you shall keep it until the fourteenth day of the same month; and the whole assembly of the congregation of [[people/Jacob|Israel]] shall kill it at evening. ^6

They shall take some of the blood, and put it on the two doorposts and on the lintel, on the houses in which they shall eat it. ^7

They shall eat the flesh in that night, roasted with fire, and unleavened bread.  They shall eat it with bitter herbs. ^8

Don't eat it raw, nor boiled at all with water, but roasted with fire; with its head, its legs and its inner parts. ^9

You shall let nothing of it remain until the morning; but that which remains of it until the morning you shall burn with fire. ^10

This is how you shall eat it:  with your waist girded, your shoes on your feet, and your staff in your hand; and you shall eat it in haste:  it is Yahweh's Passover. ^11

For I will go through the land of Egypt in that night, and will strike all the firstborn in the land of Egypt, both man and animal. Against all the gods of Egypt I will execute judgments: I am Yahweh. ^12

The blood shall be to you for a token on the houses where you are: and when I see the blood, I will pass over you, and there shall no plague be on you to destroy you, when I strike the land of Egypt. ^13

This day shall be to you for a memorial, and you shall keep it a feast to Yahweh:  throughout your generations you shall keep it a feast by an ordinance forever. ^14

"'Seven days shall you eat unleavened bread; even the first day you shall put away yeast out of your houses, for whoever eats leavened bread from the first day until the seventh day, that soul shall be cut off from Israel. ^15

In the first day there shall be to you a holy convocation, and in the seventh day a holy convocation; no manner of work shall be done in them, except that which every man must eat, that only may be done by you. ^16

You shall observe the feast of unleavened bread; for in this same day have I brought your armies out of the land of Egypt: therefore shall you observe this day throughout your generations by an ordinance forever. ^17

In the first month, on the fourteenth day of the month at evening, you shall eat unleavened bread, until the twenty first day of the month at evening. ^18

Seven days shall there be no yeast found in your houses, for whoever eats that which is leavened, that soul shall be cut off from the congregation of [[people/Jacob|Israel]], whether he be a foreigner, or one who is born in the land. ^19

You shall eat nothing leavened.  In all your habitations you shall eat unleavened bread.'" ^20

Then [[people/Moses|Moses]] called for all the elders of Israel, and said to them, "Draw out, and take lambs according to your families, and kill the Passover. ^21

You shall take a bunch of hyssop, and dip it in the blood that is in the basin, and strike the lintel and the two doorposts with the blood that is in the basin; and none of you shall go out of the door of his house until the morning. ^22

For Yahweh will pass through to strike the Egyptians; and when he sees the blood on the lintel, and on the two doorposts, Yahweh will pass over the door, and will not allow the destroyer to come in to your houses to strike you. ^23

You shall observe this thing for an ordinance to you and to your sons forever. ^24

It shall happen when you have come to the land which Yahweh will give you, according as he has promised, that you shall keep this service. ^25

It will happen, when your children ask you, 'What do you mean by this service?' ^26

that you shall say, 'It is the sacrifice of Yahweh's Passover, who passed over the houses of the children of [[people/Jacob|Israel]] in Egypt, when he struck the Egyptians, and spared our houses.'" The people bowed their heads and worshiped. ^27

The children of [[people/Jacob|Israel]] went and did so; as Yahweh had commanded [[people/Moses|Moses]] and [[people/Aaron|Aaron]], so they did. ^28

It happened at midnight, that Yahweh struck all the firstborn in the land of Egypt, from the firstborn of [[people/Pharaoh_4|Pharaoh]] who sat on his throne to the firstborn of the captive who was in the dungeon; and all the firstborn of livestock. ^29

[[people/Pharaoh_4|Pharaoh]] rose up in the night, he, and all his servants, and all the Egyptians; and there was a great cry in Egypt, for there was not a house where there was not one dead. ^30

He called for [[people/Moses|Moses]] and [[people/Aaron|Aaron]] by night, and said, "Rise up, get out from among my people, both you and the children of [[people/Jacob|Israel]]; and go, serve Yahweh, as you have said! ^31

Take both your flocks and your herds, as you have said, and be gone; and bless me also!" ^32

The Egyptians were urgent with the people, to send them out of the land in haste, for they said, "We are all dead men." ^33

The people took their dough before it was leavened, their kneading troughs being bound up in their clothes on their shoulders. ^34

The children of [[people/Jacob|Israel]] did according to the word of [[people/Moses|Moses]]; and they asked of the Egyptians jewels of silver, and jewels of gold, and clothing. ^35

Yahweh gave the people favor in the sight of the Egyptians, so that they let them have what they asked. They despoiled the Egyptians. ^36

The children of [[people/Jacob|Israel]] traveled from Rameses to Succoth, about six hundred thousand on foot who were men, besides children. ^37

A mixed multitude went up also with them, with flocks, herds, and even very much livestock. ^38

They baked unleavened cakes of the dough which they brought forth out of Egypt; for it wasn't leavened, because they were thrust out of Egypt, and couldn't wait, neither had they prepared for themselves any food. ^39

Now the time that the children of [[people/Jacob|Israel]] lived in Egypt was four hundred thirty years. ^40

It happened at the end of four hundred thirty years, even the same day it happened, that all the armies of Yahweh went out from the land of Egypt. ^41

It is a night to be much observed to Yahweh for bringing them out from the land of Egypt.  This is that night of Yahweh, to be much observed of all the children of [[people/Jacob|Israel]] throughout their generations. ^42

Yahweh said to [[people/Moses|Moses]] and [[people/Aaron|Aaron]], "This is the ordinance of the Passover.  There shall no foreigner eat of it, ^43

but every man's servant who is bought for money, when you have circumcised him, then shall he eat of it. ^44

A foreigner and a hired servant shall not eat of it. ^45

In one house shall it be eaten; you shall not carry forth anything of the flesh abroad out of the house; neither shall you break a bone of it. ^46

All the congregation of [[people/Jacob|Israel]] shall keep it. ^47

When a stranger shall live as a foreigner with you, and will keep the Passover to Yahweh, let all his males be circumcised, and then let him come near and keep it; and he shall be as one who is born in the land: but no uncircumcised person shall eat of it. ^48

One law shall be to him who is born at home, and to the stranger who lives as a foreigner among you." ^49

Thus did all the children of [[people/Jacob|Israel]].  As Yahweh commanded [[people/Moses|Moses]] and [[people/Aaron|Aaron]], so they did. ^50

It happened the same day, that Yahweh brought the children of [[people/Jacob|Israel]] out of the land of Egypt by their armies. ^51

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