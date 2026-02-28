---
type: chapter
book: 1 Thessalonians 
book_id: 52 
chapter: 5
verses: 28
---
# 1 Thessalonians 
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
## Chapter 5
But concerning the times and the seasons, brothers, you have no need that anything be written to you. ^1

For you yourselves know well that the day of the [[people/YHVH|Lord]] comes like a thief in the night. ^2

For when they are saying, "Peace and safety," then sudden destruction will come on them, like birth pains on a pregnant woman; and they will in no way escape. ^3

But you, brothers, aren't in darkness, that the day should overtake you like a thief. ^4

You are all children of light, and children of the day. We don't belong to the night, nor to darkness, ^5

so then let's not sleep, as the rest do, but let's watch and be sober. ^6

For those who sleep, sleep in the night, and those who are drunk are drunk in the night. ^7

But let us, since we belong to the day, be sober, putting on the breastplate of faith and love, and, for a helmet, the hope of salvation. ^8

For [[people/YHVH|God]] didn't appoint us to wrath, but to the obtaining of salvation through our [[people/YHVH|Lord Jesus Christ]], ^9

who died for us, that, whether we wake or sleep, we should live together with him. ^10

Therefore exhort one another, and build each other up, even as you also do. ^11

But we beg you, brothers, to know those who labor among you, and are over you in the [[people/YHVH|Lord]], and admonish you, ^12

and to respect and honor them in love for their work's sake. Be at peace among yourselves. ^13

We exhort you, brothers, admonish the disorderly, encourage the fainthearted, support the weak, be patient toward all. ^14

See that no one returns evil for evil to anyone, but always follow after that which is good, for one another, and for all. ^15

Rejoice always. ^16

Pray without ceasing. ^17

In everything give thanks, for this is the will of [[people/YHVH|God]] in [[people/YHVH|Christ Jesus]] toward you. ^18

Don't quench the Spirit. ^19

Don't despise prophesies. ^20

Test all things, and hold firmly that which is good. ^21

Abstain from every form of evil. ^22

May the [[people/YHVH|God]] of peace himself sanctify you completely. May your whole spirit, soul, and body be preserved blameless at the coming of our [[people/YHVH|Lord Jesus Christ]]. ^23

He who calls you is faithful, who will also do it. ^24

Brothers, pray for us. ^25

Greet all the brothers with a holy kiss. ^26

I solemnly charge you by the [[people/YHVH|Lord]] that this letter be read to all the holy brothers. ^27

The grace of our [[people/YHVH|Lord Jesus Christ]] be with you.  Amen. ^28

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