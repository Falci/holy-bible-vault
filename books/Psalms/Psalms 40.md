---
type: chapter
book: Psalms 
book_id: 19 
chapter: 40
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
## Chapter 40
<<For the Chief Musician.  A Psalm by David.>> I waited patiently for Yahweh.  He turned to me, and heard my cry. ^1

He brought me up also out of a horrible pit, out of the miry clay. He set my feet on a rock, and gave me a firm place to stand. ^2

He has put a new song in my mouth, even praise to our [[people/YHVH|God]]. Many shall see it, and fear, and shall trust in Yahweh. ^3

Blessed is the man who makes Yahweh his trust, and doesn't respect the proud, nor such as turn aside to lies. ^4

Many, Yahweh, my God, are the wonderful works which you have done, and your thoughts which are toward us. They can't be declared back to you.  If I would declare and speak of them, they are more than can be numbered. ^5

Sacrifice and offering you didn't desire.  You have opened my ears. You have not required burnt offering and sin offering. ^6

Then I said, "Behold, I have come.  It is written about me in the book in the scroll. ^7

I delight to do your will, my [[people/YHVH|God]].  Yes, your law is within my heart." ^8

I have proclaimed glad news of righteousness in the great assembly. Behold, I will not seal my lips, Yahweh, you know. ^9

I have not hidden your righteousness within my heart. I have declared your faithfulness and your salvation. I have not concealed your loving kindness and your truth from the great assembly. ^10

Don't withhold your tender mercies from me, Yahweh.  Let your loving kindness and your truth continually preserve me. ^11

For innumerable evils have surrounded me.  My iniquities have overtaken me, so that I am not able to look up. They are more than the hairs of my head.  My heart has failed me. ^12

Be pleased, Yahweh, to deliver me.  Hurry to help me, Yahweh. ^13

Let them be disappointed and confounded together who seek after my soul to destroy it.  Let them be turned backward and brought to dishonor who delight in my hurt. ^14

Let them be desolate by reason of their shame that tell me, "Aha!  Aha!" ^15

Let all those who seek you rejoice and be glad in you. Let such as love your salvation say continually, "Let Yahweh be exalted!" ^16

But I am poor and needy.  May the [[people/YHVH|Lord]] think about me. You are my help and my deliverer.  Don't delay, my [[people/YHVH|God]]. ^17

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