---
type: chapter
book: Lamentations 
book_id: 25 
chapter: 3
verses: 66
---
# Lamentations 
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
## Chapter 3
I am the man that has seen affliction by the rod of his wrath. ^1

He has led me and caused me to walk in darkness, and not in light. ^2

Surely against me he turns his hand again and again all the day. ^3

My flesh and my skin has he made old; he has broken my bones. ^4

He has built against me, and compassed me with gall and travail. ^5

He has made me to dwell in dark places, as those that have been long dead. ^6

He has walled me about, that I can't go forth; he has made my chain heavy. ^7

Yes, when I cry, and call for help, he shuts out my prayer. ^8

He has walled up my ways with hewn stone; he has made my paths crooked. ^9

He is to me as a bear lying in wait, as a lion in secret places. ^10

He has turned aside my ways, and pulled me in pieces; he has made me desolate. ^11

He has bent his bow, and set me as a mark for the arrow. ^12

He has caused the shafts of his quiver to enter into my kidneys. ^13

I am become a derision to all my people, and their song all the day. ^14

He has filled me with bitterness, he has sated me with wormwood. ^15

He has also broken my teeth with gravel stones; he has covered me with ashes. ^16

You have removed my soul far off from peace; I forgot prosperity. ^17

I said, My strength is perished, and my expectation from Yahweh. ^18

Remember my affliction and my misery, the wormwood and the gall. ^19

My soul still remembers them, and is bowed down within me. ^20

This I recall to my mind; therefore have I hope. ^21

[It is of] Yahweh's loving kindnesses that we are not consumed, because his compassion doesn't fail. ^22

They are new every morning; great is your faithfulness. ^23

Yahweh is my portion, says my soul; therefore will I hope in him. ^24

Yahweh is good to those who wait for him, to the soul that seeks him. ^25

It is good that a man should hope and quietly wait for the salvation of Yahweh. ^26

It is good for a man that he bear the yoke in his youth. ^27

Let him sit alone and keep silence, because he has laid it on him. ^28

Let him put his mouth in the dust, if so be there may be hope. ^29

Let him give his cheek to him who strikes him; let him be filled full with reproach. ^30

For the [[people/YHVH|Lord]] will not cast off forever. ^31

For though he cause grief, yet he will have compassion according to the multitude of his loving kindnesses. ^32

For he does not afflict willingly, nor grieve the children of men. ^33

To crush under foot all the prisoners of the earth, ^34

To turn aside the right of a man before the face of [[people/YHVH|the Most High]], ^35

To subvert a man in his cause, the [[people/YHVH|Lord]] doesn't approve. ^36

Who is he who says, and it comes to pass, when the [[people/YHVH|Lord]] doesn't command it? ^37

Doesn't evil and good come out of the mouth of [[people/YHVH|the Most High]]? ^38

Why does a living man complain, a man for the punishment of his sins? ^39

Let us search and try our ways, and turn again to Yahweh. ^40

Let us lift up our heart with our hands to [[people/YHVH|God]] in the heavens. ^41

We have transgressed and have rebelled; you have not pardoned. ^42

You have covered with anger and pursued us; you have killed, you have not pitied. ^43

You have covered yourself with a cloud, so that no prayer can pass through. ^44

You have made us an off-scouring and refuse in the midst of the peoples. ^45

All our enemies have opened their mouth wide against us. ^46

Fear and the pit are come on us, devastation and destruction. ^47

My eye runs down with streams of water, for the destruction of the daughter of my people. ^48

My eye pours down, and doesn't cease, without any intermission, ^49

Until Yahweh look down, and see from heaven. ^50

My eye affects my soul, because of all the daughters of my city. ^51

They have chased me sore like a bird, those who are my enemies without cause. ^52

They have cut off my life in the dungeon, and have cast a stone on me. ^53

Waters flowed over my head; I said, I am cut off. ^54

I called on your name, Yahweh, out of the lowest dungeon. ^55

You heard my voice; don't hide your ear at my breathing, at my cry. ^56

You drew near in the day that I called on you; you said, Don't be afraid. ^57

[[people/YHVH|Lord]], you have pleaded the causes of my soul; you have redeemed my life. ^58

Yahweh, you have seen my wrong; judge you my cause. ^59

You have seen all their vengeance and all their devices against me. ^60

You have heard their reproach, Yahweh, and all their devices against me, ^61

The lips of those that rose up against me, and their device against me all the day. ^62

See you their sitting down, and their rising up; I am their song. ^63

You will render to them a recompense, Yahweh, according to the work of their hands. ^64

You will give them hardness of heart, your curse to them. ^65

You will pursue them in anger, and destroy them from under the heavens of Yahweh. ^66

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