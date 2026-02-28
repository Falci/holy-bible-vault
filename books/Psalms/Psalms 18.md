---
type: chapter
book: Psalms 
book_id: 19 
chapter: 18
verses: 50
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
## Chapter 18
<<For the Chief Musician.  By David the servant of Yahweh, who spoke to Yahweh the words of this song in the day that Yahweh delivered him from the hand of all his enemies, and from the hand of Saul. He said,>> I love you, Yahweh, my strength. ^1

Yahweh is my rock, my fortress, and my deliverer; my [[people/YHVH|God]], my rock, in whom I take refuge; my shield, and the horn of my salvation, my high tower. ^2

I call on Yahweh, who is worthy to be praised; and I am saved from my enemies. ^3

The cords of death surrounded me.  The floods of ungodliness made me afraid. ^4

The cords of Sheol were around me.  The snares of death came on me. ^5

In my distress I called on Yahweh, and cried to my [[people/YHVH|God]]. He heard my voice out of his temple.  My cry before him came into his ears. ^6

Then the earth shook and trembled.  The foundations also of the mountains quaked and were shaken, because he was angry. ^7

Smoke went out of his nostrils.  Consuming fire came out of his mouth.  Coals were kindled by it. ^8

He bowed the heavens also, and came down.  Thick darkness was under his feet. ^9

He rode on a cherub, and flew.  Yes, he soared on the wings of the wind. ^10

He made darkness his hiding place, his pavilion around him, darkness of waters, thick clouds of the skies. ^11

At the brightness before him his thick clouds passed, hailstones and coals of fire. ^12

Yahweh also thundered in the sky.  The Most High uttered his voice: hailstones and coals of fire. ^13

He sent out his arrows, and scattered them; Yes, great lightning bolts, and routed them. ^14

Then the channels of waters appeared.  The foundations of the world were laid bare at your rebuke, Yahweh, at the blast of the breath of your nostrils. ^15

He sent from on high.  He took me.  He drew me out of many waters. ^16

He delivered me from my strong enemy, from those who hated me; for they were too mighty for me. ^17

They came on me in the day of my calamity, but Yahweh was my support. ^18

He brought me forth also into a large place.  He delivered me, because he delighted in me. ^19

Yahweh has rewarded me according to my righteousness. According to the cleanness of my hands has he recompensed me. ^20

For I have kept the ways of Yahweh, and have not wickedly departed from my [[people/YHVH|God]]. ^21

For all his ordinances were before me.  I didn't put away his statutes from me. ^22

I was also blameless with him.  I kept myself from my iniquity. ^23

Therefore Yahweh has rewarded me according to my righteousness, according to the cleanness of my hands in his eyesight. ^24

With the merciful you will show yourself merciful. With the perfect man, you will show yourself perfect. ^25

With the pure, you will show yourself pure.  With the crooked you will show yourself shrewd. ^26

For you will save the afflicted people, but the haughty eyes you will bring down. ^27

For you will light my lamp, Yahweh.  My God will light up my darkness. ^28

For by you, I advance through a troop.  By my [[people/YHVH|God]], I leap over a wall. ^29

As for [[people/YHVH|God]], his way is perfect.  The word of Yahweh is tried. He is a shield to all those who take refuge in him. ^30

For who is [[people/YHVH|God]], except Yahweh?  Who is a rock, besides our God, ^31

the [[people/YHVH|God]] who arms me with strength, and makes my way perfect? ^32

He makes my feet like deer's feet, and sets me on my high places. ^33

He teaches my hands to war, so that my arms bend a bow of bronze. ^34

You have also given me the shield of your salvation. Your right hand sustains me.  Your gentleness has made me great. ^35

You have enlarged my steps under me, My feet have not slipped. ^36

I will pursue my enemies, and overtake them.  Neither will I turn again until they are consumed. ^37

I will strike them through, so that they will not be able to rise. They shall fall under my feet. ^38

For you have girded me with strength to the battle. You have subdued under me those who rose up against me. ^39

You have also made my enemies turn their backs to me, that I might cut off those who hate me. ^40

They cried, but there was none to save; even to Yahweh, but he didn't answer them. ^41

Then I beat them small as the dust before the wind. I cast them out as the mire of the streets. ^42

You have delivered me from the strivings of the people. You have made me the head of the nations.  A people whom I have not known shall serve me. ^43

As soon as they hear of me they shall obey me.  The foreigners shall submit themselves to me. ^44

The foreigners shall fade away, and shall come trembling out of their close places. ^45

Yahweh lives; and blessed be my rock.  Exalted be the [[people/YHVH|God of my salvation]], ^46

even the [[people/YHVH|God]] who executes vengeance for me, and subdues peoples under me. ^47

He rescues me from my enemies.  Yes, you lift me up above those who rise up against me.  You deliver me from the violent man. ^48

Therefore I will give thanks to you, Yahweh, among the nations, and will sing praises to your name. ^49

He gives great deliverance to his king, and shows loving kindness to his anointed, to [[people/David|David]] and to his seed, forevermore. ^50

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