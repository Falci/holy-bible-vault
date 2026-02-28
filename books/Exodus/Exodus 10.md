---
type: chapter
book: Exodus 
book_id: 2 
chapter: 10
verses: 29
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
## Chapter 10
Yahweh said to [[people/Moses|Moses]], "Go in to [[people/Pharaoh_4|Pharaoh]], for I have hardened his heart, and the heart of his servants, that I may show these my signs in the midst of them, ^1

and that you may tell in the hearing of your son, and of your son's son, what things I have done to Egypt, and my signs which I have done among them; that you may know that I am Yahweh." ^2

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] went in to [[people/Pharaoh_4|Pharaoh]], and said to him, "This is what Yahweh, the [[people/YHVH|God of the Hebrews]], says: 'How long will you refuse to humble yourself before me? Let my people go, that they may serve me. ^3

Or else, if you refuse to let my people go, behold, tomorrow I will bring locusts into your country, ^4

and they shall cover the surface of the earth, so that one won't be able to see the earth.  They shall eat the residue of that which has escaped, which remains to you from the hail, and shall eat every tree which grows for you out of the field. ^5

Your houses shall be filled, and the houses of all your servants, and the houses of all the Egyptians; as neither your fathers nor your fathers' fathers have seen, since the day that they were on the earth to this day.'" He turned, and went out from [[people/Pharaoh_4|Pharaoh]]. ^6

[[people/Pharaoh_4|Pharaoh]]'s servants said to him, "How long will this man be a snare to us?  Let the men go, that they may serve Yahweh, their [[people/YHVH|God]]. Don't you yet know that Egypt is destroyed?" ^7

[[people/Moses|Moses]] and [[people/Aaron|Aaron]] were brought again to [[people/Pharaoh_4|Pharaoh]], and he said to them, "Go, serve Yahweh your God; but who are those who will go?" ^8

[[people/Moses|Moses]] said, "We will go with our young and with our old; with our sons and with our daughters, with our flocks and with our herds will we go; for we must hold a feast to Yahweh." ^9

He said to them, "Yahweh be with you if I will let you go with your little ones!  See, evil is clearly before your faces. ^10

Not so!  Go now you who are men, and serve Yahweh; for that is what you desire!"  They were driven out from [[people/Pharaoh_4|Pharaoh]]'s presence. ^11

Yahweh said to [[people/Moses|Moses]], "Stretch out your hand over the land of Egypt for the locusts, that they may come up on the land of Egypt, and eat every herb of the land, even all that the hail has left." ^12

[[people/Moses|Moses]] stretched forth his rod over the land of Egypt, and Yahweh brought an east wind on the land all that day, and all the night; and when it was morning, the east wind brought the locusts. ^13

The locusts went up over all the land of Egypt, and rested in all the borders of Egypt.  They were very grievous. Before them there were no such locusts as they, neither after them shall be such. ^14

For they covered the surface of the whole earth, so that the land was darkened, and they ate every herb of the land, and all the fruit of the trees which the hail had left. There remained nothing green, either tree or herb of the field, through all the land of Egypt. ^15

Then [[people/Pharaoh_4|Pharaoh]] called for [[people/Moses|Moses]] and [[people/Aaron|Aaron]] in haste, and he said, "I have sinned against Yahweh your God, and against you. ^16

Now therefore please forgive my sin again, and pray to Yahweh your God, that he may also take away from me this death." ^17

He went out from [[people/Pharaoh_4|Pharaoh]], and prayed to Yahweh. ^18

Yahweh turned an exceeding strong west wind, which took up the locusts, and drove them into the Red Sea{or, Sea of Reeds}. There remained not one locust in all the borders of Egypt. ^19

But Yahweh hardened [[people/Pharaoh_4|Pharaoh]]'s heart, and he didn't let the children of [[people/Jacob|Israel]] go. ^20

Yahweh said to [[people/Moses|Moses]], "Stretch out your hand toward the sky, that there may be darkness over the land of Egypt, even darkness which may be felt." ^21

[[people/Moses|Moses]] stretched forth his hand toward the sky, and there was a thick darkness in all the land of Egypt three days. ^22

They didn't see one another, neither did anyone rise from his place for three days; but all the children of [[people/Jacob|Israel]] had light in their dwellings. ^23

[[people/Pharaoh_4|Pharaoh]] called to [[people/Moses|Moses]], and said, "Go, serve Yahweh. Only let your flocks and your herds stay behind. Let your little ones also go with you." ^24

[[people/Moses|Moses]] said, "You must also give into our hand sacrifices and burnt offerings, that we may sacrifice to Yahweh our [[people/YHVH|God]]. ^25

Our livestock also shall go with us.  There shall not a hoof be left behind, for of it we must take to serve Yahweh our [[people/YHVH|God]]; and we don't know with what we must serve Yahweh, until we come there." ^26

But Yahweh hardened [[people/Pharaoh_4|Pharaoh]]'s heart, and he wouldn't let them go. ^27

[[people/Pharaoh_4|Pharaoh]] said to him, "Get away from me!  Be careful to see my face no more; for in the day you see my face you shall die!" ^28

[[people/Moses|Moses]] said, "You have spoken well.  I will see your face again no more." ^29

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