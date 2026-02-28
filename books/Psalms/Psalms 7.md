---
type: chapter
book: Psalms 
book_id: 19 
chapter: 7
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
## Chapter 7
<<A meditation by David, which he sang to Yahweh, concerning the words of Cush, the Benjamite.>> Yahweh, my God, I take refuge in you. Save me from all those who pursue me, and deliver me, ^1

lest they tear apart my soul like a lion, ripping it in pieces, while there is none to deliver. ^2

Yahweh, my God, if I have done this, if there is iniquity in my hands, ^3

if I have rewarded evil to him who was at peace with me (yes, if I have delivered him who without cause was my adversary), ^4

let the enemy pursue my soul, and overtake it; yes, let him tread my life down to the earth, and lay my glory in the dust.  Selah. ^5

Arise, Yahweh, in your anger.  Lift up yourself against the rage of my adversaries.  Awake for me.  You have commanded judgment. ^6

Let the congregation of the peoples surround you. Rule over them on high. ^7

Yahweh administers judgment to the peoples.  Judge me, Yahweh, according to my righteousness, and to my integrity that is in me. ^8

Oh let the wickedness of the wicked come to an end, but establish the righteous; their minds and hearts are searched by the righteous [[people/YHVH|God]]. ^9

My shield is with [[people/YHVH|God]], who saves the upright in heart. ^10

[[people/YHVH|God]] is a righteous judge, yes, a God who has indignation every day. ^11

If a man doesn't relent, he will sharpen his sword; he has bent and strung his bow. ^12

He has also prepared for himself the instruments of death. He makes ready his flaming arrows. ^13

Behold, he travails with iniquity.  Yes, he has conceived mischief, and brought forth falsehood. ^14

He has dug a hole, and has fallen into the pit which he made. ^15

The trouble he causes shall return to his own head. His violence shall come down on the crown of his own head. ^16

I will give thanks to Yahweh according to his righteousness, and will sing praise to the name of Yahweh Most High. ^17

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