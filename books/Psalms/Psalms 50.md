---
type: chapter
book: Psalms 
book_id: 19 
chapter: 50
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
## Chapter 50
<<A Psalm by Asaph.>> The [[people/YHVH|Mighty One]], [[people/YHVH|God]], Yahweh, speaks, and calls the earth from sunrise to sunset. ^1

Out of Zion, the perfection of beauty, [[people/YHVH|God]] shines forth. ^2

Our [[people/YHVH|God]] comes, and does not keep silent.  A fire devours before him. It is very stormy around him. ^3

He calls to the heavens above, to the earth, that he may judge his people: ^4

"Gather my saints together to me, those who have made a covenant with me by sacrifice." ^5

The heavens shall declare his righteousness, for [[people/YHVH|God]] himself is judge.  Selah. ^6

"Hear, my people, and I will speak; Israel, and I will testify against you.  I am [[people/YHVH|God]], your God. ^7

I don't rebuke you for your sacrifices.  Your burnt offerings are continually before me. ^8

I have no need for a bull from your stall, nor male goats from your pens. ^9

For every animal of the forest is mine, and the livestock on a thousand hills. ^10

I know all the birds of the mountains.  The wild animals of the field are mine. ^11

If I were hungry, I would not tell you, for the world is mine, and all that is in it. ^12

Will I eat the flesh of bulls, or drink the blood of goats? ^13

Offer to [[people/YHVH|God]] the sacrifice of thanksgiving.  Pay your vows to [[people/YHVH|the Most High]]. ^14

Call on me in the day of trouble.  I will deliver you, and you will honor me." ^15

But to the wicked [[people/YHVH|God]] says, "What right do you have to declare my statutes, that you have taken my covenant on your lips, ^16

seeing you hate instruction, and throw my words behind you? ^17

When you saw a thief, you consented with him, and have participated with adulterers. ^18

"You give your mouth to evil.  Your tongue frames deceit. ^19

You sit and speak against your brother.  You slander your own mother's son. ^20

You have done these things, and I kept silent. You thought that the I was just like you.  I will rebuke you, and accuse you in front of your eyes. ^21

"Now consider this, you who forget [[people/YHVH|God]], lest I tear you into pieces, and there be none to deliver. ^22

Whoever offers the sacrifice of thanksgiving glorifies me, and prepares his way so that I will show [[people/YHVH|God]]'s salvation to him." ^23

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