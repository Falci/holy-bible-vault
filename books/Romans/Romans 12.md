---
type: chapter
book: Romans 
book_id: 45 
chapter: 12
verses: 21
---
# Romans 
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
## Chapter 12
Therefore I urge you, brothers, by the mercies of [[people/YHVH|God]], to present your bodies a living sacrifice, holy, acceptable to God, which is your spiritual service. ^1

Don't be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of [[people/YHVH|God]]. ^2

For I say, through the grace that was given me, to every man who is among you, not to think of himself more highly than he ought to think; but to think reasonably, as [[people/YHVH|God]] has apportioned to each person a measure of faith. ^3

For even as we have many members in one body, and all the members don't have the same function, ^4

so we, who are many, are one body in [[people/YHVH|Christ]], and individually members one of another. ^5

Having gifts differing according to the grace that was given to us, if prophecy, let us prophesy according to the proportion of our faith; ^6

or service, let us give ourselves to service; or he who teaches, to his teaching; ^7

or he who exhorts, to his exhorting:  he who gives, let him do it with liberality; he who rules, with diligence; he who shows mercy, with cheerfulness. ^8

Let love be without hypocrisy.  Abhor that which is evil. Cling to that which is good. ^9

In love of the brothers be tenderly affectionate one to another; in honor preferring one another; ^10

not lagging in diligence; fervent in spirit; serving the [[people/YHVH|Lord]]; ^11

rejoicing in hope; enduring in troubles; continuing steadfastly in prayer; ^12

contributing to the needs of the saints; given to hospitality. ^13

Bless those who persecute you; bless, and don't curse. ^14

Rejoice with those who rejoice.  Weep with those who weep. ^15

Be of the same mind one toward another.  Don't set your mind on high things, but associate with the humble. Don't be wise in your own conceits. ^16

Repay no one evil for evil.  Respect what is honorable in the sight of all men. ^17

If it is possible, as much as it is up to you, be at peace with all men. ^18

Don't seek revenge yourselves, beloved, but give place to God's wrath.  For it is written, "Vengeance belongs to me; I will repay, says the Lord."{Deuteronomy 32:35} ^19

Therefore "If your enemy is hungry, feed him.  If he is thirsty, give him a drink; for in doing so, you will heap coals of fire on his head."{Proverbs 25:21-22} ^20

Don't be overcome by evil, but overcome evil with good. ^21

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