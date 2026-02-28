---
type: chapter
book: Exodus 
book_id: 2 
chapter: 7
verses: 25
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
## Chapter 7
Yahweh said to [[people/Moses|Moses]], "Behold, I have made you as [[people/YHVH|God]] to [[people/Pharaoh_4|Pharaoh]]; and [[people/Aaron|Aaron]] your brother shall be your prophet. ^1

You shall speak all that I command you; and [[people/Aaron|Aaron]] your brother shall speak to [[people/Pharaoh_4|Pharaoh]], that he let the children of Israel go out of his land. ^2

I will harden [[people/Pharaoh_4|Pharaoh]]'s heart, and multiply my signs and my wonders in the land of Egypt. ^3

But [[people/Pharaoh_4|Pharaoh]] will not listen to you, and I will lay my hand on Egypt, and bring forth my armies, my people the children of [[people/Jacob|Israel]], out of the land of Egypt by great judgments. ^4

The Egyptians shall know that I am Yahweh, when I stretch forth my hand on Egypt, and bring out the children of [[people/Jacob|Israel]] from among them." ^5

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] did so.  As Yahweh commanded them, so they did. ^6

[[people/Moses|Moses]] was eighty years old, and [[people/Aaron|Aaron]] eighty-three years old, when they spoke to [[people/Pharaoh_4|Pharaoh]]. ^7

Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^8

"When [[people/Pharaoh_4|Pharaoh]] speaks to you, saying, 'Perform a miracle!' then you shall tell [[people/Aaron|Aaron]], 'Take your rod, and cast it down before Pharaoh, that it become a serpent.'" ^9

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] went in to [[people/Pharaoh_4|Pharaoh]], and they did so, as Yahweh had commanded:  and Aaron cast down his rod before Pharaoh and before his servants, and it became a serpent. ^10

Then [[people/Pharaoh_4|Pharaoh]] also called for the wise men and the sorcerers. They also, the magicians of Egypt, did in like manner with their enchantments. ^11

For they cast down every man his rod, and they became serpents: but [[people/Aaron|Aaron]]'s rod swallowed up their rods. ^12

[[people/Pharaoh_4|Pharaoh]]'s heart was hardened, and he didn't listen to them; as Yahweh had spoken. ^13

Yahweh said to [[people/Moses|Moses]], "[[people/Pharaoh_4|Pharaoh]]'s heart is stubborn. He refuses to let the people go. ^14

Go to [[people/Pharaoh_4|Pharaoh]] in the morning.  Behold, he goes out to the water; and you shall stand by the river's bank to meet him; and the rod which was turned to a serpent you shall take in your hand. ^15

You shall tell him, 'Yahweh, the [[people/YHVH|God of the Hebrews]], has sent me to you, saying, "Let my people go, that they may serve me in the wilderness:"  and behold, until now you haven't listened. ^16

Thus says Yahweh, "In this you shall know that I am Yahweh. Behold, I will strike with the rod that is in my hand on the waters which are in the river, and they shall be turned to blood. ^17

The fish that are in the river shall die, and the river shall become foul; and the Egyptians shall loathe to drink water from the river."'" ^18

Yahweh said to [[people/Moses|Moses]], "Tell [[people/Aaron|Aaron]], 'Take your rod, and stretch out your hand over the waters of Egypt, over their rivers, over their streams, and over their pools, and over all their ponds of water, that they may become blood; and there shall be blood throughout all the land of Egypt, both in vessels of wood and in vessels of stone.'" ^19

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] did so, as Yahweh commanded; and he lifted up the rod, and struck the waters that were in the river, in the sight of [[people/Pharaoh_4|Pharaoh]], and in the sight of his servants; and all the waters that were in the river were turned to blood. ^20

The fish that were in the river died; and the river became foul, and the Egyptians couldn't drink water from the river; and the blood was throughout all the land of Egypt. ^21

The magicians of Egypt did in like manner with their enchantments; and [[people/Pharaoh_4|Pharaoh]]'s heart was hardened, and he didn't listen to them; as Yahweh had spoken. ^22

[[people/Pharaoh_4|Pharaoh]] turned and went into his house, neither did he lay even this to heart. ^23

All the Egyptians dug round about the river for water to drink; for they couldn't drink of the water of the river. ^24

Seven days were fulfilled, after Yahweh had struck the river. ^25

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