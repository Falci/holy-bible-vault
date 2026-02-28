---
type: chapter
book: Psalms 
book_id: 19 
chapter: 35
verses: 28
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
## Chapter 35
<<By David.>> Contend, Yahweh, with those who contend with me. Fight against those who fight against me. ^1

Take hold of shield and buckler, and stand up for my help. ^2

Brandish the spear and block those who pursue me. Tell my soul, "I am your salvation." ^3

Let those who seek after my soul be disappointed and brought to dishonor.  Let those who plot my ruin be turned back and confounded. ^4

Let them be as chaff before the wind, Yahweh's angel driving them on. ^5

Let their way be dark and slippery, Yahweh's angel pursuing them. ^6

For without cause they have hidden their net in a pit for me. Without cause they have dug a pit for my soul. ^7

Let destruction come on him unawares.  Let his net that he has hidden catch himself.  Let him fall into that destruction. ^8

My soul shall be joyful in Yahweh.  It shall rejoice in his salvation. ^9

All my bones shall say, "Yahweh, who is like you, who delivers the poor from him who is too strong for him; yes, the poor and the needy from him who robs him?" ^10

Unrighteous witnesses rise up.  They ask me about things that I don't know about. ^11

They reward me evil for good, to the bereaving of my soul. ^12

But as for me, when they were sick, my clothing was sackcloth. I afflicted my soul with fasting.  My prayer returned into my own bosom. ^13

I behaved myself as though it had been my friend or my brother. I bowed down mourning, as one who mourns his mother. ^14

But in my adversity, they rejoiced, and gathered themselves together. The attackers gathered themselves together against me, and I didn't know it.  They tore at me, and didn't cease. ^15

Like the profane mockers in feasts, they gnashed their teeth at me. ^16

[[people/YHVH|Lord]], how long will you look on?  Rescue my soul from their destruction, my precious life from the lions. ^17

I will give you thanks in the great assembly.  I will praise you among many people. ^18

Don't let those who are my enemies wrongfully rejoice over me; neither let those who hate me without a cause wink their eyes. ^19

For they don't speak peace, but they devise deceitful words against those who are quiet in the land. ^20

Yes, they opened their mouth wide against me. They said, "Aha!  Aha!  Our eye has seen it!" ^21

You have seen it, Yahweh.  Don't keep silent.  [[people/YHVH|Lord]], don't be far from me. ^22

Wake up!  Rise up to defend me, my [[people/YHVH|God]]!  My [[people/YHVH|Lord]], contend for me! ^23

Vindicate me, Yahweh my God, according to your righteousness. Don't let them gloat over me. ^24

Don't let them say in their heart, "Aha!  That's the way we want it!" Don't let them say, "We have swallowed him up!" ^25

Let them be disappointed and confounded together who rejoice at my calamity.  Let them be clothed with shame and dishonor who magnify themselves against me. ^26

Let them shout for joy and be glad, who favor my righteous cause. Yes, let them say continually, "Yahweh be magnified, who has pleasure in the prosperity of his servant!" ^27

My tongue shall talk about your righteousness and about your praise all day long. ^28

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