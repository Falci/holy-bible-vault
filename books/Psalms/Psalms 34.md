---
type: chapter
book: Psalms 
book_id: 19 
chapter: 34
verses: 22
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
## Chapter 34
<<By David; when he pretended to be insane before Abimelech, who drove him away, and he departed.Psalm 34 is an acrostic poem, with each verse starting with a letter of the alphabet (ordered from Alef to Tav).>> I will bless Yahweh at all times. His praise will always be in my mouth. ^1

My soul shall boast in Yahweh.  The humble shall hear of it, and be glad. ^2

Oh magnify Yahweh with me.  Let us exalt his name together. ^3

I sought Yahweh, and he answered me, and delivered me from all my fears. ^4

They looked to him, and were radiant.  Their faces shall never be covered with shame. ^5

This poor man cried, and Yahweh heard him, and saved him out of all his troubles. ^6

The angel of Yahweh encamps round about those who fear him, and delivers them. ^7

Oh taste and see that Yahweh is good.  Blessed is the man who takes refuge in him. ^8

Oh fear Yahweh, you his saints, for there is no lack with those who fear him. ^9

The young lions do lack, and suffer hunger, but those who seek Yahweh shall not lack any good thing. ^10

Come, you children, listen to me.  I will teach you the fear of Yahweh. ^11

Who is someone who desires life, and loves many days, that he may see good? ^12

Keep your tongue from evil, and your lips from speaking lies. ^13

Depart from evil, and do good.  seek peace, and pursue it. ^14

Yahweh's eyes are toward the righteous.  His ears listen to their cry. ^15

Yahweh's face is against those who do evil, to cut off the memory of them from the earth. ^16

The righteous cry, and Yahweh hears, and delivers them out of all their troubles. ^17

Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit. ^18

Many are the afflictions of the righteous, but Yahweh delivers him out of them all. ^19

He protects all of his bones.  Not one of them is broken. ^20

Evil shall kill the wicked.  Those who hate the righteous shall be condemned. ^21

Yahweh redeems the soul of his servants.  None of those who take refuge in him shall be condemned. ^22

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