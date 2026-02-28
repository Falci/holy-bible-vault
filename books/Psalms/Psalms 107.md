---
type: chapter
book: Psalms 
book_id: 19 
chapter: 107
verses: 43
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
## Chapter 107
Give thanks to Yahweh, for he is good, for his loving kindness endures forever. ^1

Let the redeemed by Yahweh say so, whom he has redeemed from the hand of the adversary, ^2

And gathered out of the lands, from the east and from the west, from the north and from the south. ^3

They wandered in the wilderness in a desert way. They found no city to live in. ^4

Hungry and thirsty, their soul fainted in them. ^5

Then they cried to Yahweh in their trouble, and he delivered them out of their distresses, ^6

he led them also by a straight way, that they might go to a city to live in. ^7

Let them praise Yahweh for his loving kindness, for his wonderful works to the children of men! ^8

For he satisfies the longing soul.  He fills the hungry soul with good. ^9

Some sat in darkness and in the shadow of death, being bound in affliction and iron, ^10

because they rebelled against the words of [[people/YHVH|God]], and condemned the counsel of [[people/YHVH|the Most High]]. ^11

Therefore he brought down their heart with labor. They fell down, and there was none to help. ^12

Then they cried to Yahweh in their trouble, and he saved them out of their distresses. ^13

He brought them out of darkness and the shadow of death, and broke their bonds in sunder. ^14

Let them praise Yahweh for his loving kindness, for his wonderful works to the children of men! ^15

For he has broken the gates of brass, and cut through bars of iron. ^16

Fools are afflicted because of their disobedience, and because of their iniquities. ^17

Their soul abhors all kinds of food.  They draw near to the gates of death. ^18

Then they cry to Yahweh in their trouble, he saves them out of their distresses. ^19

He sends his word, and heals them, and delivers them from their graves. ^20

Let them praise Yahweh for his loving kindness, for his wonderful works to the children of men! ^21

Let them offer the sacrifices of thanksgiving, and declare his works with singing. ^22

Those who go down to the sea in ships, who do business in great waters; ^23

These see Yahweh's works, and his wonders in the deep. ^24

For he commands, and raises the stormy wind, which lifts up its waves. ^25

They mount up to the sky; they go down again to the depths. Their soul melts away because of trouble. ^26

They reel back and forth, and stagger like a drunken man, and are at their wits' end. ^27

Then they cry to Yahweh in their trouble, and he brings them out of their distress. ^28

He makes the storm a calm, so that its waves are still. ^29

Then they are glad because it is calm, so he brings them to their desired haven. ^30

Let them praise Yahweh for his loving kindness, for his wonderful works for the children of men! ^31

Let them exalt him also in the assembly of the people, and praise him in the seat of the elders. ^32

He turns rivers into a desert, water springs into a thirsty ground, ^33

and a fruitful land into a salt waste, for the wickedness of those who dwell in it. ^34

He turns a desert into a pool of water, and a dry land into water springs. ^35

There he makes the hungry live, that they may prepare a city to live in, ^36

sow fields, plant vineyards, and reap the fruits of increase. ^37

He blesses them also, so that they are multiplied greatly. He doesn't allow their livestock to decrease. ^38

Again, they are diminished and bowed down through oppression, trouble, and sorrow. ^39

He pours contempt on princes, and causes them to wander in a trackless waste. ^40

Yet he lifts the needy out of their affliction, and increases their families like a flock. ^41

The upright will see it, and be glad.  All the wicked will shut their mouths. ^42

Whoever is wise will pay attention to these things. They will consider the loving kindnesses of Yahweh. ^43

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