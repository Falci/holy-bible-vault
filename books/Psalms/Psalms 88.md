---
type: chapter
book: Psalms 
book_id: 19 
chapter: 88
verses: 18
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
## Chapter 88
<<A Song.  A Psalm by the sons of Korah.  For the Chief Musician. To the tune of "The Suffering of Affliction."  A contemplation by Heman, the Ezrahite.>> Yahweh, the [[people/YHVH|God of my salvation]], I have cried day and night before you. ^1

Let my prayer enter into your presence.  Turn your ear to my cry. ^2

For my soul is full of troubles.  My life draws near to Sheol. ^3

I am counted among those who go down into the pit. I am like a man who has no help, ^4

set apart among the dead, like the slain who lie in the grave, whom you remember no more.  They are cut off from your hand. ^5

You have laid me in the lowest pit, in the darkest depths. ^6

Your wrath lies heavily on me.  You have afflicted me with all your waves.  Selah. ^7

You have taken my friends from me.  You have made me an abomination to them.  I am confined, and I can't escape. ^8

My eyes are dim from grief.  I have called on you daily, Yahweh. I have spread out my hands to you. ^9

Do you show wonders to the dead?  Do the dead rise up and praise you?  Selah. ^10

Is your loving kindness declared in the grave? Or your faithfulness in Destruction? ^11

Are your wonders made known in the dark?  Or your righteousness in the land of forgetfulness? ^12

But to you, Yahweh, I have cried.  In the morning, my prayer comes before you. ^13

Yahweh, why do you reject my soul?  Why do you hide your face from me? ^14

I am afflicted and ready to die from my youth up. While I suffer your terrors, I am distracted. ^15

Your fierce wrath has gone over me.  Your terrors have cut me off. ^16

They came around me like water all day long. They completely engulfed me. ^17

You have put lover and friend far from me, and my friends into darkness. ^18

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