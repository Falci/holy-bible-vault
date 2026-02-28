---
type: chapter
book: Job 
book_id: 18 
chapter: 38
verses: 41
---
# Job 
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
## Chapter 38
Then Yahweh answered [[people/Job|Job]] out of the whirlwind, ^1

"Who is this who darkens counsel by words without knowledge? ^2

Brace yourself like a man, for I will question you, then you answer me! ^3

"Where were you when I laid the foundations of the earth? Declare, if you have understanding. ^4

Who determined the measures of it, if you know? Or who stretched the line on it? ^5

Whereupon were the foundations of it fastened? Or who laid its cornerstone, ^6

when the morning stars sang together, and all the sons of [[people/YHVH|God]] shouted for joy? ^7

"Or who shut up the sea with doors, when it broke forth from the womb, ^8

when I made clouds its garment, and wrapped it in thick darkness, ^9

marked out for it my bound, set bars and doors, ^10

and said, 'Here you may come, but no further.  Here shall your proud waves be stayed?' ^11

"Have you commanded the morning in your days, and caused the dawn to know its place; ^12

that it might take hold of the ends of the earth, and shake the wicked out of it? ^13

It is changed as clay under the seal, and stands forth as a garment. ^14

From the wicked, their light is withheld.  The high arm is broken. ^15

"Have you entered into the springs of the sea?  Or have you walked in the recesses of the deep? ^16

Have the gates of death been revealed to you?  Or have you seen the gates of the shadow of death? ^17

Have you comprehended the earth in its breadth?  Declare, if you know it all. ^18

"What is the way to the dwelling of light?  As for darkness, where is its place, ^19

that you should take it to its bound, that you should discern the paths to its house? ^20

Surely you know, for you were born then, and the number of your days is great! ^21

Have you entered the treasuries of the snow, or have you seen the treasures of the hail, ^22

which I have reserved against the time of trouble, against the day of battle and war? ^23

By what way is the lightning distributed, or the east wind scattered on the earth? ^24

Who has cut a channel for the flood water, or the path for the thunderstorm; ^25

To cause it to rain on a land where no man is; on the wilderness, in which there is no man; ^26

to satisfy the waste and desolate ground, to cause the tender grass to spring forth? ^27

Does the rain have a father?  Or who fathers the drops of dew? ^28

Out of whose womb came the ice?  The gray frost of the sky, who has given birth to it? ^29

The waters become hard like stone, when the surface of the deep is frozen. ^30

"Can you bind the cluster of the Pleiades, or loosen the cords of Orion? ^31

Can you lead forth the constellations in their season? Or can you guide the Bear with her cubs? ^32

Do you know the laws of the heavens?  Can you establish the dominion of it over the earth? ^33

"Can you lift up your voice to the clouds, That abundance of waters may cover you? ^34

Can you send forth lightnings, that they may go? Do they report to you, 'Here we are?' ^35

Who has put wisdom in the inward parts?  Or who has given understanding to the mind? ^36

Who can number the clouds by wisdom?  Or who can pour out the bottles of the sky, ^37

when the dust runs into a mass, and the clods of earth stick together? ^38

"Can you hunt the prey for the lioness, or satisfy the appetite of the young lions, ^39

when they crouch in their dens, and lie in wait in the thicket? ^40

Who provides for the raven his prey, when his young ones cry to [[people/YHVH|God]], and wander for lack of food? ^41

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