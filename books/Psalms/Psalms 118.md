---
type: chapter
book: Psalms 
book_id: 19 
chapter: 118
verses: 29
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
## Chapter 118
Give thanks to Yahweh, for he is good, for his loving kindness endures forever. ^1

Let Israel now say that his loving kindness endures forever. ^2

Let the house of [[people/Aaron|Aaron]] now say that his loving kindness endures forever. ^3

Now let those who fear Yahweh say that his loving kindness endures forever. ^4

Out of my distress, I called on Yah.  Yah answered me with freedom. ^5

Yahweh is on my side.  I will not be afraid.  What can man do to me? ^6

Yahweh is on my side among those who help me.  Therefore I will look in triumph at those who hate me. ^7

It is better to take refuge in Yahweh, than to put confidence in man. ^8

It is better to take refuge in Yahweh, than to put confidence in princes. ^9

All the nations surrounded me, but in the name of Yahweh, I cut them off. ^10

They surrounded me, yes, they surrounded me.  In the name of Yahweh I indeed cut them off. ^11

They surrounded me like bees.  They are quenched like the burning thorns.  In the name of Yahweh I cut them off. ^12

You pushed me back hard, to make me fall, but Yahweh helped me. ^13

Yah is my strength and song.  He has become my salvation. ^14

The voice of rejoicing and salvation is in the tents of the righteous.  "The right hand of Yahweh does valiantly. ^15

The right hand of Yahweh is exalted!  The right hand of Yahweh does valiantly!" ^16

I will not die, but live, and declare Yah's works. ^17

Yah has punished me severely, but he has not given me over to death. ^18

Open to me the gates of righteousness.  I will enter into them. I will give thanks to Yah. ^19

This is the gate of Yahweh; the righteous will enter into it. ^20

I will give thanks to you, for you have answered me, and have become my salvation. ^21

The stone which the builders rejected has become the head of the corner. ^22

This is Yahweh's doing.  It is marvelous in our eyes. ^23

This is the day that Yahweh has made.  We will rejoice and be glad in it! ^24

Save us now, we beg you, Yahweh!  Yahweh, we beg you, send prosperity now. ^25

Blessed is he who comes in the name of Yahweh!  We have blessed you out of the house of Yahweh. ^26

Yahweh is [[people/YHVH|God]], and he has given us light.  Bind the sacrifice with cords, even to the horns of the altar. ^27

You are my [[people/YHVH|God]], and I will give thanks to you. You are my [[people/YHVH|God]], I will exalt you. ^28

Oh give thanks to Yahweh, for he is good, for his loving kindness endures forever. ^29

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