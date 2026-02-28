---
type: chapter
book: Psalms 
book_id: 19 
chapter: 31
verses: 24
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
## Chapter 31
<<For the Chief Musician.  A Psalm by David.>> In you, Yahweh, I take refuge.  Let me never be disappointed. Deliver me in your righteousness. ^1

Bow down your ear to me.  Deliver me speedily.  Be to me a strong rock, a house of defense to save me. ^2

For you are my rock and my fortress, therefore for your name's sake lead me and guide me. ^3

Pluck me out of the net that they have laid secretly for me, for you are my stronghold. ^4

Into your hand I commend my spirit.  You redeem me, Yahweh, God of truth. ^5

I hate those who regard lying vanities, but I trust in Yahweh. ^6

I will be glad and rejoice in your loving kindness, for you have seen my affliction.  You have known my soul in adversities. ^7

You have not shut me up into the hand of the enemy. You have set my feet in a large place. ^8

Have mercy on me, Yahweh, for I am in distress.  My eye, my soul, and my body waste away with grief. ^9

For my life is spent with sorrow, my years with sighing. My strength fails because of my iniquity.  My bones are wasted away. ^10

Because of all my adversaries I have become utterly contemptible to my neighbors, A fear to my acquaintances. Those who saw me on the street fled from me. ^11

I am forgotten from their hearts like a dead man. I am like broken pottery. ^12

For I have heard the slander of many, terror on every side, while they conspire together against me, they plot to take away my life. ^13

But I trust in you, Yahweh.  I said, "You are my [[people/YHVH|God]]." ^14

My times are in your hand.  Deliver me from the hand of my enemies, and from those who persecute me. ^15

Make your face to shine on your servant.  Save me in your loving kindness. ^16

Let me not be disappointed, Yahweh, for I have called on you. Let the wicked be disappointed.  Let them be silent in Sheol. ^17

Let the lying lips be mute, which speak against the righteous insolently, with pride and contempt. ^18

Oh how great is your goodness, which you have laid up for those who fear you, which you have worked for those who take refuge in you, before the sons of men! ^19

In the shelter of your presence you will hide them from the plotting of man.  You will keep them secretly in a dwelling away from the strife of tongues. ^20

Praise be to Yahweh, for he has shown me his marvelous loving kindness in a strong city. ^21

As for me, I said in my haste, "I am cut off from before your eyes." Nevertheless you heard the voice of my petitions when I cried to you. ^22

Oh love Yahweh, all you his saints!  Yahweh preserves the faithful, and fully recompenses him who behaves arrogantly. ^23

Be strong, and let your heart take courage, all you who hope in Yahweh. ^24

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