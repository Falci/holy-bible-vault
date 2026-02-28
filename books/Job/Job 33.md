---
type: chapter
book: Job 
book_id: 18 
chapter: 33
verses: 33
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
## Chapter 33
"However, [[people/Job|Job]], Please hear my speech, and listen to all my words. ^1

See now, I have opened my mouth.  My tongue has spoken in my mouth. ^2

My words shall utter the uprightness of my heart. That which my lips know they shall speak sincerely. ^3

The Spirit of [[people/YHVH|God]] has made me, and the breath of the [[people/YHVH|Almighty]] gives me life. ^4

If you can, answer me.  Set your words in order before me, and stand forth. ^5

Behold, I am toward [[people/YHVH|God]] even as you are.  I am also formed out of the clay. ^6

Behold, my terror shall not make you afraid, neither shall my pressure be heavy on you. ^7

"Surely you have spoken in my hearing, I have heard the voice of your words, saying, ^8

'I am clean, without disobedience.  I am innocent, neither is there iniquity in me. ^9

Behold, he finds occasions against me.  He counts me for his enemy. ^10

He puts my feet in the stocks.  He marks all my paths.' ^11

"Behold, I will answer you.  In this you are not just, for [[people/YHVH|God]] is greater than man. ^12

Why do you strive against him, because he doesn't give account of any of his matters? ^13

For [[people/YHVH|God]] speaks once, yes twice, though man pays no attention. ^14

In a dream, in a vision of the night, when deep sleep falls on men, in slumbering on the bed; ^15

Then he opens the ears of men, and seals their instruction, ^16

That he may withdraw man from his purpose, and hide pride from man. ^17

He keeps back his soul from the pit, and his life from perishing by the sword. ^18

He is chastened also with pain on his bed, with continual strife in his bones; ^19

So that his life abhors bread, and his soul dainty food. ^20

His flesh is so consumed away, that it can't be seen. His bones that were not seen stick out. ^21

Yes, his soul draws near to the pit, and his life to the destroyers. ^22

"If there is beside him an angel, an interpreter, one among a thousand, to show to man what is right for him; ^23

then God is gracious to him, and says, 'Deliver him from going down to the pit, I have found a ransom.' ^24

His flesh shall be fresher than a child's. He returns to the days of his youth. ^25

He prays to [[people/YHVH|God]], and he is favorable to him, so that he sees his face with joy.  He restores to man his righteousness. ^26

He sings before men, and says, 'I have sinned, and perverted that which was right, and it didn't profit me. ^27

He has redeemed my soul from going into the pit. My life shall see the light.' ^28

"Behold, [[people/YHVH|God]] works all these things, twice, yes three times, with a man, ^29

to bring back his soul from the pit, that he may be enlightened with the light of the living. ^30

Mark well, [[people/Job|Job]], and listen to me.  Hold your peace, and I will speak. ^31

If you have anything to say, answer me.  Speak, for I desire to justify you. ^32

If not, listen to me.  Hold your peace, and I will teach you wisdom." ^33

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