---
type: chapter
book: Job 
book_id: 18 
chapter: 30
verses: 31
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
## Chapter 30
"But now those who are younger than I have me in derision, whose fathers I would have disdained to put with my sheep dogs. ^1

Of what use is the strength of their hands to me, men in whom ripe age has perished? ^2

They are gaunt from lack and famine.  They gnaw the dry ground, in the gloom of waste and desolation. ^3

They pluck salt herbs by the bushes.  The roots of the broom are their food. ^4

They are driven out from the midst of men.  They cry after them as after a thief; ^5

So that they dwell in frightful valleys, and in holes of the earth and of the rocks. ^6

Among the bushes they bray; and under the nettles they are gathered together. ^7

They are children of fools, yes, children of base men. They were flogged out of the land. ^8

"Now I have become their song.  Yes, I am a byword to them. ^9

They abhor me, they stand aloof from me, and don't hesitate to spit in my face. ^10

For he has untied his cord, and afflicted me; and they have thrown off restraint before me. ^11

On my right hand rise the rabble.  They thrust aside my feet, They cast up against me their ways of destruction. ^12

They mar my path, They set forward my calamity, without anyone's help. ^13

As through a wide breach they come, in the midst of the ruin they roll themselves in. ^14

Terrors have turned on me.  They chase my honor as the wind. My welfare has passed away as a cloud. ^15

"Now my soul is poured out within me.  Days of affliction have taken hold on me. ^16

In the night season my bones are pierced in me, and the pains that gnaw me take no rest. ^17

By great force is my garment disfigured.  It binds me about as the collar of my coat. ^18

He has cast me into the mire.  I have become like dust and ashes. ^19

I cry to you, and you do not answer me.  I stand up, and you gaze at me. ^20

You have turned to be cruel to me.  With the might of your hand you persecute me. ^21

You lift me up to the wind, and drive me with it. You dissolve me in the storm. ^22

For I know that you will bring me to death, To the house appointed for all living. ^23

"However doesn't one stretch out a hand in his fall? Or in his calamity therefore cry for help? ^24

Didn't I weep for him who was in trouble?  Wasn't my soul grieved for the needy? ^25

When I looked for good, then evil came; When I waited for light, there came darkness. ^26

My heart is troubled, and doesn't rest.  Days of affliction have come on me. ^27

I go mourning without the sun.  I stand up in the assembly, and cry for help. ^28

I am a brother to jackals, and a companion to ostriches. ^29

My skin grows black and peels from me.  My bones are burned with heat. ^30

Therefore my harp has turned to mourning, and my pipe into the voice of those who weep. ^31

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