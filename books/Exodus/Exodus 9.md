---
type: chapter
book: Exodus 
book_id: 2 
chapter: 9
verses: 35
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
## Chapter 9
Then Yahweh said to [[people/Moses|Moses]], "Go in to [[people/Pharaoh_4|Pharaoh]], and tell him, 'This is what Yahweh, the [[people/YHVH|God of the Hebrews]], says: "Let my people go, that they may serve me. ^1

For if you refuse to let them go, and hold them still, ^2

behold, the hand of Yahweh is on your livestock which are in the field, on the horses, on the donkeys, on the camels, on the herds, and on the flocks with a very grievous pestilence. ^3

Yahweh will make a distinction between the livestock of [[people/Jacob|Israel]] and the livestock of Egypt; and there shall nothing die of all that belongs to the children of Israel."'" ^4

Yahweh appointed a set time, saying, "Tomorrow Yahweh shall do this thing in the land." ^5

Yahweh did that thing on the next day; and all the livestock of Egypt died, but of the livestock of the children of [[people/Jacob|Israel]], not one died. ^6

[[people/Pharaoh_4|Pharaoh]] sent, and, behold, there was not so much as one of the livestock of the Israelites dead.  But the heart of Pharaoh was stubborn, and he didn't let the people go. ^7

Yahweh said to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], "Take to you handfuls of ashes of the furnace, and let Moses sprinkle it toward the sky in the sight of [[people/Pharaoh_4|Pharaoh]]. ^8

It shall become small dust over all the land of Egypt, and shall be a boil breaking forth with boils on man and on animal, throughout all the land of Egypt." ^9

They took ashes of the furnace, and stood before [[people/Pharaoh_4|Pharaoh]]; and [[people/Moses|Moses]] sprinkled it up toward the sky; and it became a boil breaking forth with boils on man and on animal. ^10

The magicians couldn't stand before [[people/Moses|Moses]] because of the boils; for the boils were on the magicians, and on all the Egyptians. ^11

Yahweh hardened the heart of [[people/Pharaoh_4|Pharaoh]], and he didn't listen to them, as Yahweh had spoken to [[people/Moses|Moses]]. ^12

Yahweh said to [[people/Moses|Moses]], "Rise up early in the morning, and stand before [[people/Pharaoh_4|Pharaoh]], and tell him, 'This is what Yahweh, the [[people/YHVH|God of the Hebrews]], says:  "Let my people go, that they may serve me. ^13

For this time I will send all my plagues against your heart, against your officials, and against your people; that you may know that there is none like me in all the earth. ^14

For now I would have put forth my hand, and struck you and your people with pestilence, and you would have been cut off from the earth; ^15

but indeed for this cause I have made you stand: to show you my power, and that my name may be declared throughout all the earth; ^16

as you still exalt yourself against my people, that you won't let them go. ^17

Behold, tomorrow about this time I will cause it to rain a very grievous hail, such as has not been in Egypt since the day it was founded even until now. ^18

Now therefore command that all of your livestock and all that you have in the field be brought into shelter. Every man and animal that is found in the field, and isn't brought home, the hail shall come down on them, and they shall die."'" ^19

Those who feared the word of Yahweh among the servants of [[people/Pharaoh_4|Pharaoh]] made their servants and their livestock flee into the houses. ^20

Whoever didn't regard the word of Yahweh left his servants and his livestock in the field. ^21

Yahweh said to [[people/Moses|Moses]], "Stretch forth your hand toward the sky, that there may be hail in all the land of Egypt, on man, and on animal, and on every herb of the field, throughout the land of Egypt." ^22

[[people/Moses|Moses]] stretched forth his rod toward the heavens, and Yahweh sent thunder, hail, and lightning flashed down to the earth. Yahweh rained hail on the land of Egypt. ^23

So there was very severe hail, and lightning mixed with the hail, such as had not been in all the land of Egypt since it became a nation. ^24

The hail struck throughout all the land of Egypt all that was in the field, both man and animal; and the hail struck every herb of the field, and broke every tree of the field. ^25

Only in the land of Goshen, where the children of [[people/Jacob|Israel]] were, there was no hail. ^26

[[people/Pharaoh_4|Pharaoh]] sent, and called for [[people/Moses|Moses]] and [[people/Aaron|Aaron]], and said to them, "I have sinned this time.  Yahweh is righteous, and I and my people are wicked. ^27

Pray to Yahweh; for there has been enough of mighty thunderings and hail.  I will let you go, and you shall stay no longer." ^28

[[people/Moses|Moses]] said to him, "As soon as I have gone out of the city, I will spread abroad my hands to Yahweh.  The thunders shall cease, neither shall there be any more hail; that you may know that the earth is Yahweh's. ^29

But as for you and your servants, I know that you don't yet fear Yahweh God." ^30

The flax and the barley were struck, for the barley was in the ear, and the flax was in bloom. ^31

But the wheat and the spelt were not struck, for they had not grown up. ^32

[[people/Moses|Moses]] went out of the city from [[people/Pharaoh_4|Pharaoh]], and spread abroad his hands to Yahweh; and the thunders and hail ceased, and the rain was not poured on the earth. ^33

When [[people/Pharaoh_4|Pharaoh]] saw that the rain and the hail and the thunders were ceased, he sinned yet more, and hardened his heart, he and his servants. ^34

The heart of [[people/Pharaoh_4|Pharaoh]] was hardened, and he didn't let the children of [[people/Jacob|Israel]] go, just as Yahweh had spoken through [[people/Moses|Moses]]. ^35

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