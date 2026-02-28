---
type: chapter
book: Job 
book_id: 18 
chapter: 21
verses: 34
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
## Chapter 21
Then [[people/Job|Job]] answered, ^1

"Listen diligently to my speech.  Let this be your consolation. ^2

Allow me, and I also will speak; After I have spoken, mock on. ^3

As for me, is my complaint to man?  Why shouldn't I be impatient? ^4

Look at me, and be astonished.  Lay your hand on your mouth. ^5

When I remember, I am troubled.  Horror takes hold of my flesh. ^6

"Why do the wicked live, become old, yes, and grow mighty in power? ^7

Their child is established with them in their sight, their offspring before their eyes. ^8

Their houses are safe from fear, neither is the rod of [[people/YHVH|God]] upon them. ^9

Their bulls breed without fail.  Their cows calve, and don't miscarry. ^10

They send forth their little ones like a flock. Their children dance. ^11

They sing to the tambourine and harp, and rejoice at the sound of the pipe. ^12

They spend their days in prosperity.  In an instant they go down to Sheol. ^13

They tell [[people/YHVH|God]], 'Depart from us, for we don't want to know about your ways. ^14

What is the [[people/YHVH|Almighty]], that we should serve him? What profit should we have, if we pray to him?' ^15

Behold, their prosperity is not in their hand.  The counsel of the wicked is far from me. ^16

"How often is it that the lamp of the wicked is put out, that their calamity comes on them, that [[people/YHVH|God]] distributes sorrows in his anger? ^17

How often is it that they are as stubble before the wind, as chaff that the storm carries away? ^18

You say, '[[people/YHVH|God]] lays up his iniquity for his children.' Let him recompense it to himself, that he may know it. ^19

Let his own eyes see his destruction.  Let him drink of the wrath of the [[people/YHVH|Almighty]]. ^20

For what does he care for his house after him, when the number of his months is cut off? ^21

"Shall any teach [[people/YHVH|God]] knowledge, seeing he judges those who are high? ^22

One dies in his full strength, being wholly at ease and quiet. ^23

His pails are full of milk.  The marrow of his bones is moistened. ^24

Another dies in bitterness of soul, and never tastes of good. ^25

They lie down alike in the dust.  The worm covers them. ^26

"Behold, I know your thoughts, the devices with which you would wrong me. ^27

For you say, 'Where is the house of the prince? Where is the tent in which the wicked lived?' ^28

Haven't you asked wayfaring men?  Don't you know their evidences, ^29

that the evil man is reserved to the day of calamity, That they are led forth to the day of wrath? ^30

Who shall declare his way to his face?  Who shall repay him what he has done? ^31

Yet he will be borne to the grave.  Men shall keep watch over the tomb. ^32

The clods of the valley shall be sweet to him.  All men shall draw after him, as there were innumerable before him. ^33

So how can you comfort me with nonsense, seeing that in your answers there remains only falsehood?" ^34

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