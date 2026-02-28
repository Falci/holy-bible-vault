---
type: chapter
book: Psalms 
book_id: 19 
chapter: 89
verses: 52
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
## Chapter 89
<<A contemplation by Ethan, the Ezrahite.>> I will sing of the loving kindness of Yahweh forever.  With my mouth, I will make known your faithfulness to all generations. ^1

I indeed declare, "Love stands firm forever.  You established the heavens.  Your faithfulness is in them." ^2

"I have made a covenant with my chosen one, I have sworn to David, my servant, ^3

'I will establish your seed forever, and build up your throne to all generations.'"  Selah. ^4

The heavens will praise your wonders, Yahweh; your faithfulness also in the assembly of the holy ones. ^5

For who in the skies can be compared to Yahweh?  Who among the sons of the heavenly beings is like Yahweh, ^6

a very awesome [[people/YHVH|God]] in the council of the holy ones, to be feared above all those who are around him? ^7

Yahweh, God of Armies, who is a mighty one, like you? Yah, your faithfulness is around you. ^8

You rule the pride of the sea.  When its waves rise up, you calm them. ^9

You have broken Rahab in pieces, like one of the slain. You have scattered your enemies with your mighty arm. ^10

The heavens are yours.  The earth also is yours; the world and its fullness.  You have founded them. ^11

The north and the south, you have created them. Tabor and Hermon rejoice in your name. ^12

You have a mighty arm.  Your hand is strong, and your right hand is exalted. ^13

Righteousness and justice are the foundation of your throne. Loving kindness and truth go before your face. ^14

Blessed are the people who learn to acclaim you. They walk in the light of your presence, Yahweh. ^15

In your name they rejoice all day.  In your righteousness, they are exalted. ^16

For you are the glory of their strength.  In your favor, our horn will be exalted. ^17

For our shield belongs to Yahweh; our king to the [[people/YHVH|Holy One of Israel]]. ^18

Then you spoke in vision to your saints, and said, "I have bestowed strength on the warrior.  I have exalted a young man from the people. ^19

I have found David, my servant.  I have anointed him with my holy oil, ^20

with whom my hand shall be established.  My arm will also strengthen him. ^21

No enemy will tax him.  No wicked man will oppress him. ^22

I will beat down his adversaries before him, and strike those who hate him. ^23

But my faithfulness and my loving kindness will be with him. In my name, his horn will be exalted. ^24

I will set his hand also on the sea, and his right hand on the rivers. ^25

He will call to me, 'You are my Father, my [[people/YHVH|God]], and the rock of my salvation!' ^26

I will also appoint him my firstborn, the highest of the kings of the earth. ^27

I will keep my loving kindness for him forevermore. My covenant will stand firm with him. ^28

I will also make his seed endure forever, and his throne as the days of heaven. ^29

If his children forsake my law, and don't walk in my ordinances; ^30

if they break my statutes, and don't keep my commandments; ^31

then I will punish their sin with the rod, and their iniquity with stripes. ^32

But I will not completely take my loving kindness from him, nor allow my faithfulness to fail. ^33

I will not break my covenant, nor alter what my lips have uttered. ^34

Once have I sworn by my holiness, I will not lie to [[people/David|David]]. ^35

His seed will endure forever, his throne like the sun before me. ^36

It will be established forever like the moon, the faithful witness in the sky."  Selah. ^37

But you have rejected and spurned.  You have been angry with your anointed. ^38

You have renounced the covenant of your servant. You have defiled his crown in the dust. ^39

You have broken down all his hedges.  You have brought his strongholds to ruin. ^40

All who pass by the way rob him.  He has become a reproach to his neighbors. ^41

You have exalted the right hand of his adversaries. You have made all of his enemies rejoice. ^42

Yes, you turn back the edge of his sword, and haven't supported him in battle. ^43

You have ended his splendor, and thrown his throne down to the ground. ^44

You have shortened the days of his youth.  You have covered him with shame.  Selah. ^45

How long, Yahweh?  Will you hide yourself forever? Will your wrath burn like fire? ^46

Remember how short my time is!  For what vanity have you created all the children of men! ^47

What man is he who shall live and not see death, who shall deliver his soul from the power of Sheol?  Selah. ^48

[[people/YHVH|Lord]], where are your former loving kindnesses, which you swore to [[people/David|David]] in your faithfulness? ^49

Remember, [[people/YHVH|Lord]], the reproach of your servants, how I bear in my heart the taunts of all the mighty peoples, ^50

With which your enemies have mocked, Yahweh, with which they have mocked the footsteps of your anointed one. ^51

Blessed be Yahweh forevermore.  Amen, and Amen. ^52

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