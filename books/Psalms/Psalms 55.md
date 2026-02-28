---
type: chapter
book: Psalms 
book_id: 19 
chapter: 55
verses: 23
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
## Chapter 55
<<For the Chief Musician.  On stringed instruments. A contemplation by David.>> Listen to my prayer, [[people/YHVH|God]]. Don't hide yourself from my supplication. ^1

Attend to me, and answer me.  I am restless in my complaint, and moan, ^2

Because of the voice of the enemy, Because of the oppression of the wicked.  For they bring suffering on me. In anger they hold a grudge against me. ^3

My heart is severely pained within me.  The terrors of death have fallen on me. ^4

Fearfulness and trembling have come on me. Horror has overwhelmed me. ^5

I said, "Oh that I had wings like a dove!  Then I would fly away, and be at rest. ^6

Behold, then I would wander far off.  I would lodge in the wilderness."  Selah. ^7

"I would hurry to a shelter from the stormy wind and storm." ^8

Confuse them, [[people/YHVH|Lord]], and confound their language, for I have seen violence and strife in the city. ^9

Day and night they prowl around on its walls.  Malice and abuse are also within her. ^10

Destructive forces are within her.  Threats and lies don't depart from her streets. ^11

For it was not an enemy who insulted me, then I could have endured it.  Neither was it he who hated me who raised himself up against me, then I would have hid myself from him. ^12

But it was you, a man like me, my companion, and my familiar friend. ^13

We took sweet fellowship together.  We walked in [[people/YHVH|God]]'s house with company. ^14

Let death come suddenly on them.  Let them go down alive into Sheol. For wickedness is in their dwelling, in the midst of them. ^15

As for me, I will call on [[people/YHVH|God]].  Yahweh will save me. ^16

Evening, morning, and at noon, I will cry out in distress. He will hear my voice. ^17

He has redeemed my soul in peace from the battle that was against me, although there are many who oppose me. ^18

[[people/YHVH|God]], who is enthroned forever, will hear, and answer them. Selah.  They never change, who don't fear God. ^19

He raises his hands against his friends.  He has violated his covenant. ^20

His mouth was smooth as butter, but his heart was war. His words were softer than oil, yet they were drawn swords. ^21

Cast your burden on Yahweh, and he will sustain you. He will never allow the righteous to be moved. ^22

But you, [[people/YHVH|God]], will bring them down into the pit of destruction. Bloodthirsty and deceitful men shall not live out half their days, but I will trust in you. ^23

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