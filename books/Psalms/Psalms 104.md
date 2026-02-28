---
type: chapter
book: Psalms 
book_id: 19 
chapter: 104
verses: 35
---
# Psalms 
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
## Chapter 104
Bless Yahweh, my soul.  Yahweh, my God, you are very great. You are clothed with honor and majesty. ^1

He covers himself with light as with a garment. He stretches out the heavens like a curtain. ^2

He lays the beams of his chambers in the waters. He makes the clouds his chariot.  He walks on the wings of the wind. ^3

He makes his messengers{or, angels} winds; his servants flames of fire. ^4

He laid the foundations of the earth, that it should not be moved forever. ^5

You covered it with the deep as with a cloak.  The waters stood above the mountains. ^6

At your rebuke they fled.  At the voice of your thunder they hurried away. ^7

The mountains rose, the valleys sank down, to the place which you had assigned to them. ^8

You have set a boundary that they may not pass over; that they don't turn again to cover the earth. ^9

He sends forth springs into the valleys.  They run among the mountains. ^10

They give drink to every animal of the field.  The wild donkeys quench their thirst. ^11

The birds of the sky nest by them.  They sing among the branches. ^12

He waters the mountains from his chambers.  The earth is filled with the fruit of your works. ^13

He causes the grass to grow for the livestock, and plants for man to cultivate, that he may bring forth food out of the earth: ^14

wine that makes glad the heart of man, oil to make his face to shine, and bread that strengthens man's heart. ^15

Yahweh's trees are well watered, the cedars of Lebanon, which he has planted; ^16

where the birds make their nests.  The stork makes its home in the fir trees. ^17

The high mountains are for the wild goats.  The rocks are a refuge for the rock badgers. ^18

He appointed the moon for seasons.  The sun knows when to set. ^19

You make darkness, and it is night, in which all the animals of the forest prowl. ^20

The young lions roar after their prey, and seek their food from [[people/YHVH|God]]. ^21

The sun rises, and they steal away, and lay down in their dens. ^22

Man goes forth to his work, to his labor until the evening. ^23

Yahweh, how many are your works!  In wisdom have you made them all. The earth is full of your riches. ^24

There is the sea, great and wide, in which are innumerable living things, both small and large animals. ^25

There the ships go, and leviathan, whom you formed to play there. ^26

These all wait for you, that you may give them their food in due season. ^27

You give to them; they gather.  You open your hand; they are satisfied with good. ^28

You hide your face:  they are troubled; you take away their breath: they die, and return to the dust. ^29

You send forth your Spirit:  they are created.  You renew the face of the ground. ^30

Let the glory of Yahweh endure forever.  Let Yahweh rejoice in his works. ^31

He looks at the earth, and it trembles.  He touches the mountains, and they smoke. ^32

I will sing to Yahweh as long as I live.  I will sing praise to my [[people/YHVH|God]] while I have any being. ^33

Let your meditation be sweet to him.  I will rejoice in Yahweh. ^34

Let sinners be consumed out of the earth.  Let the wicked be no more. Bless Yahweh, my soul.  Praise Yah! ^35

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