---
type: chapter
book: Psalms 
book_id: 19 
chapter: 59
verses: 17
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
## Chapter 59
<<For the Chief Musician.  To the tune of "Do Not Destroy." A poem by David, when Saul sent, and they watched the house to kill him.>> Deliver me from my enemies, my [[people/YHVH|God]]. Set me on high from those who rise up against me. ^1

Deliver me from the workers of iniquity.  Save me from the bloodthirsty men. ^2

For, behold, they lie in wait for my soul.  The mighty gather themselves together against me, not for my disobedience, nor for my sin, Yahweh. ^3

I have done no wrong, yet they are ready to attack me. Rise up, behold, and help me! ^4

You, Yahweh God of Armies, the [[people/YHVH|God of Israel]], rouse yourself to punish the nations.  Show no mercy to the wicked traitors.  Selah. ^5

They return at evening, howling like dogs, and prowl around the city. ^6

Behold, they spew with their mouth.  Swords are in their lips, "For," they say, "who hears us?" ^7

But you, Yahweh, laugh at them.  You scoff at all the nations. ^8

Oh, my Strength, I watch for you, for [[people/YHVH|God]] is my high tower. ^9

My [[people/YHVH|God]] will go before me with his loving kindness. God will let me look at my enemies in triumph. ^10

Don't kill them, or my people may forget.  Scatter them by your power, and bring them down, [[people/YHVH|Lord]] our shield. ^11

For the sin of their mouth, and the words of their lips, let them be caught in their pride, for the curses and lies which they utter. ^12

Consume them in wrath.  Consume them, and they will be no more. Let them know that [[people/YHVH|God]] rules in Jacob, to the ends of the earth.  Selah. ^13

At evening let them return.  Let them howl like a dog, and go around the city. ^14

They shall wander up and down for food, and wait all night if they aren't satisfied. ^15

But I will sing of your strength.  Yes, I will sing aloud of your loving kindness in the morning.  For you have been my high tower, a refuge in the day of my distress. ^16

To you, my strength, I will sing praises.  For [[people/YHVH|God]] is my high tower, the God of my mercy. ^17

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