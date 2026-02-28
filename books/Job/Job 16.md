---
type: chapter
book: Job 
book_id: 18 
chapter: 16
verses: 22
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
## Chapter 16
Then [[people/Job|Job]] answered, ^1

"I have heard many such things.  You are all miserable comforters! ^2

Shall vain words have an end?  Or what provokes you that you answer? ^3

I also could speak as you do.  If your soul were in my soul's place, I could join words together against you, and shake my head at you, ^4

but I would strengthen you with my mouth.  The solace of my lips would relieve you. ^5

"Though I speak, my grief is not subsided.  Though I forbear, what am I eased? ^6

But now, God, you have surely worn me out.  You have made desolate all my company. ^7

You have shriveled me up.  This is a witness against me. My leanness rises up against me.  It testifies to my face. ^8

He has torn me in his wrath, and persecuted me. He has gnashed on me with his teeth.  My adversary sharpens his eyes on me. ^9

They have gaped on me with their mouth.  They have struck me on the cheek reproachfully.  They gather themselves together against me. ^10

[[people/YHVH|God]] delivers me to the ungodly, and casts me into the hands of the wicked. ^11

I was at ease, and he broke me apart.  Yes, he has taken me by the neck, and dashed me to pieces.  He has also set me up for his target. ^12

His archers surround me.  He splits my kidneys apart, and does not spare.  He pours out my gall on the ground. ^13

He breaks me with breach on breach.  He runs on me like a giant. ^14

I have sewed sackcloth on my skin, and have thrust my horn in the dust. ^15

My face is red with weeping.  Deep darkness is on my eyelids. ^16

Although there is no violence in my hands, and my prayer is pure. ^17

"Earth, don't cover my blood.  Let my cry have no place to rest. ^18

Even now, behold, my witness is in heaven.  He who vouches for me is on high. ^19

My friends scoff at me.  My eyes pour out tears to [[people/YHVH|God]], ^20

that he would maintain the right of a man with [[people/YHVH|God]], of a son of man with his neighbor! ^21

For when a few years are come, I shall go the way from whence I shall not return. ^22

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