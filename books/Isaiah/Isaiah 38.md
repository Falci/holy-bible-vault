---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 38
verses: 22
---
# Isaiah 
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
In those days was [[people/Hezekiah|Hezekiah]] sick and near death. [[people/Isaiah|Isaiah]] the prophet, the son of [[people/Amoz|Amoz]], came to him, and said to him, "Thus says Yahweh, 'Set your house in order, for you will die, and not live.'" ^1

Then [[people/Hezekiah|Hezekiah]] turned his face to the wall and prayed to Yahweh, ^2

and said, "Remember now, Yahweh, I beg you, how I have walked before you in truth and with a perfect heart, and have done that which is good in your sight."  [[people/Hezekiah|Hezekiah]] wept bitterly. ^3

Then the word of Yahweh came to [[people/Isaiah|Isaiah]], saying, ^4

"Go, and tell [[people/Hezekiah|Hezekiah]], 'Thus says Yahweh, the [[people/YHVH|God]] of [[people/David|David]] your father, "I have heard your prayer.  I have seen your tears. Behold, I will add fifteen years to your life. ^5

I will deliver you and this city out of the hand of the king of Assyria, and I will defend this city. ^6

This shall be the sign to you from Yahweh, that Yahweh will do this thing that he has spoken. ^7

Behold, I will cause the shadow on the sundial, which has gone down on the sundial of [[people/Ahaz|Ahaz]] with the sun, to return backward ten steps. So the sun returned ten steps on the sundial on which it had gone down."'" ^8

The writing of [[people/Hezekiah|Hezekiah]] king of Judah, when he had been sick, and had recovered of his sickness. ^9

I said, "In the middle of my life I go into the gates of Sheol. I am deprived of the residue of my years." ^10

I said, "I won't see Yah, Yah in the land of the living. I will see man no more with the inhabitants of the world. ^11

My dwelling is removed, and is carried away from me like a shepherd's tent.  I have rolled up, like a weaver, my life. He will cut me off from the loom.  From day even to night you will make an end of me. ^12

I waited patiently until morning.  He breaks all my bones like a lion.  From day even to night you will make an end of me. ^13

I chattered like a swallow or a crane.  I moaned like a dove. My eyes weaken looking upward.  [[people/YHVH|Lord]], I am oppressed. Be my security." ^14

What will I say?  He has both spoken to me, and himself has done it. I will walk carefully all my years because of the anguish of my soul. ^15

[[people/YHVH|Lord]], men live by these things; and my spirit finds life in all of them:  you restore me, and cause me to live. ^16

Behold, for peace I had great anguish, but you have in love for my soul delivered it from the pit of corruption; for you have cast all my sins behind your back. ^17

For Sheol can't praise you.  Death can't celebrate you. Those who go down into the pit can't hope for your truth. ^18

The living, the living, he shall praise you, as I do this day. The father shall make known your truth to the children. ^19

Yahweh will save me.  Therefore we will sing my songs with stringed instruments all the days of our life in the house of Yahweh. ^20

Now [[people/Isaiah|Isaiah]] had said, "Let them take a cake of figs, and lay it for a poultice on the boil, and he shall recover." ^21

[[people/Hezekiah|Hezekiah]] also had said, "What is the sign that I will go up to the house of Yahweh?" ^22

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