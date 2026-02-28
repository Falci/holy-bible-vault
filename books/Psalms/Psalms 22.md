---
type: chapter
book: Psalms 
book_id: 19 
chapter: 22
verses: 31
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
## Chapter 22
<<For the Chief Musician; set to "The Doe of the Morning." A Psalm by David.>> My [[people/YHVH|God]], my God, why have you forsaken me? Why are you so far from helping me, and from the words of my groaning? ^1

My [[people/YHVH|God]], I cry in the daytime, but you don't answer; in the night season, and am not silent. ^2

But you are holy, you who inhabit the praises of Israel. ^3

Our fathers trusted in you.  They trusted, and you delivered them. ^4

They cried to you, and were delivered.  They trusted in you, and were not disappointed. ^5

But I am a worm, and no man; a reproach of men, and despised by the people. ^6

All those who see me mock me.  They insult me with their lips. They shake their heads, saying, ^7

"He trusts in Yahweh; let him deliver him.  Let him rescue him, since he delights in him." ^8

But you brought me out of the womb.  You made me trust at my mother's breasts. ^9

I was thrown on you from my mother's womb.  You are my [[people/YHVH|God]] since my mother bore me. ^10

Don't be far from me, for trouble is near.  For there is none to help. ^11

Many bulls have surrounded me.  Strong bulls of Bashan have encircled me. ^12

They open their mouths wide against me, lions tearing prey and roaring. ^13

I am poured out like water.  All my bones are out of joint. My heart is like wax; it is melted within me. ^14

My strength is dried up like a potsherd.  My tongue sticks to the roof of my mouth.  You have brought me into the dust of death. ^15

For dogs have surrounded me.  A company of evil-doers have enclosed me.  Like a lion, they pin my hands and feet.{or, They have pierced my hands and feet.  (DSS)} ^16

I can count all of my bones.  They look and stare at me. ^17

They divide my garments among them.  They cast lots for my clothing. ^18

But don't be far off, Yahweh.  You are my help: hurry to help me. ^19

Deliver my soul from the sword, my precious life from the power of the dog. ^20

Save me from the lion's mouth!  Yes, from the horns of the wild oxen, you have answered me. ^21

I will declare your name to my brothers.  In the midst of the assembly, I will praise you. ^22

You who fear Yahweh, praise him!  All you descendants of [[people/Jacob|Jacob]], glorify him!  Stand in awe of him, all you descendants of [[people/Jacob|Israel]]! ^23

For he has not despised nor abhorred the affliction of the afflicted, Neither has he hidden his face from him; but when he cried to him, he heard. ^24

Of you comes my praise in the great assembly.  I will pay my vows before those who fear him. ^25

The humble shall eat and be satisfied.  They shall praise Yahweh who seek after him.  Let your hearts live forever. ^26

All the ends of the earth shall remember and turn to Yahweh. All the relatives of the nations shall worship before you. ^27

For the kingdom is Yahweh's. He is the ruler over the nations. ^28

All the rich ones of the earth shall eat and worship. All those who go down to the dust shall bow before him, even he who can't keep his soul alive. ^29

Posterity shall serve him.  Future generations shall be told about the [[people/YHVH|Lord]]. ^30

They shall come and shall declare his righteousness to a people that shall be born, for he has done it. ^31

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