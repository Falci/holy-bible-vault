---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 43
verses: 28
---
# Isaiah 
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
## Chapter 43
But now thus says Yahweh who created you, [[people/Jacob|Jacob]], and he who formed you, [[people/Jacob|Israel]]:  "Don't be afraid, for I have redeemed you. I have called you by your name.  You are mine. ^1

When you pass through the waters, I will be with you; and through the rivers, they will not overflow you. When you walk through the fire, you will not be burned, and flame will not scorch you. ^2

For I am Yahweh your God, the [[people/YHVH|Holy One of Israel]], your [[people/YHVH|Savior]]. I have given Egypt as your ransom, Ethiopia and Seba in your place. ^3

Since you have been precious and honored in my sight, and I have loved you; therefore I will give people in your place, and nations instead of your life. ^4

Don't be afraid; for I am with you.  I will bring your seed from the east, and gather you from the west. ^5

I will tell the north, 'Give them up!' and tell the south, 'Don't hold them back!  Bring my sons from far, and my daughters from the ends of the earth-- ^6

everyone who is called by my name, and whom I have created for my glory, whom I have formed, yes, whom I have made.'" ^7

Bring out the blind people who have eyes, and the deaf who have ears. ^8

Let all the nations be gathered together, and let the peoples be assembled.  Who among them can declare this, and show us former things?  Let them bring their witnesses, that they may be justified; or let them hear, and say, "That is true." ^9

"You are my witnesses," says Yahweh, "With my servant whom I have chosen; that you may know and believe me, and understand that I am he.  Before me there was no [[people/YHVH|God]] formed, neither will there be after me. ^10

I myself am Yahweh; and besides me there is no savior. ^11

I have declared, I have saved, and I have shown; and there was no strange god among you.  Therefore you are my witnesses," says Yahweh, "and I am [[people/YHVH|God]]. ^12

Yes, since the day was I am he; and there is no one who can deliver out of my hand.  I will work, and who can hinder it?" ^13

Thus says Yahweh, your Redeemer, the [[people/YHVH|Holy One of Israel]]: "For your sake, I have sent to Babylon, and I will bring all of them down as fugitives, even the Chaldeans, in the ships of their rejoicing. ^14

I am Yahweh, your [[people/YHVH|Holy One]], the [[people/YHVH|Creator of Israel]], your [[people/YHVH|King]]." ^15

Thus says Yahweh, who makes a way in the sea, and a path in the mighty waters; ^16

who brings forth the chariot and horse, the army and the mighty man (they lie down together, they shall not rise; they are extinct, they are quenched like a wick): ^17

"Don't remember the former things, and don't consider the things of old. ^18

Behold, I will do a new thing.  It springs forth now. Don't you know it?  I will even make a way in the wilderness, and rivers in the desert. ^19

The animals of the field shall honor me, the jackals and the ostriches; because I give water in the wilderness and rivers in the desert, to give drink to my people, my chosen, ^20

the people which I formed for myself, that they might set forth my praise. ^21

Yet you have not called on me, [[people/Jacob|Jacob]]; but you have been weary of me, [[people/Jacob|Israel]]. ^22

You have not brought me of your sheep for burnt offerings; neither have you honored me with your sacrifices. I have not burdened you with offerings, nor wearied you with frankincense. ^23

You have bought me no sweet cane with money, nor have you filled me with the fat of your sacrifices; but you have burdened me with your sins.  You have wearied me with your iniquities. ^24

I, even I, am he who blots out your transgressions for my own sake; and I will not remember your sins. ^25

Put me in remembrance.  Let us plead together.  Set forth your case, that you may be justified. ^26

Your first father sinned, and your teachers have transgressed against me. ^27

Therefore I will profane the princes of the sanctuary; and I will make [[people/Jacob|Jacob]] a curse, and [[people/Jacob|Israel]] a reviling." ^28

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