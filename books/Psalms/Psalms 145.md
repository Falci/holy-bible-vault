---
type: chapter
book: Psalms 
book_id: 19 
chapter: 145
verses: 21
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
## Chapter 145
<<A praise psalm by David.This is an acrostic psalm, with every verse (including the second half of verse 13) starting with a consecutive letter of the Hebrew alphabet.>> I will exalt you, my [[people/YHVH|God]], the [[people/YHVH|King]].  I will praise your name forever and ever. ^1

Every day I will praise you.  I will extol your name forever and ever. ^2

Great is Yahweh, and greatly to be praised! His greatness is unsearchable. ^3

One generation will commend your works to another, and will declare your mighty acts. ^4

Of the glorious majesty of your honor, of your wondrous works, I will meditate. ^5

Men will speak of the might of your awesome acts. I will declare your greatness. ^6

They will utter the memory of your great goodness, and will sing of your righteousness. ^7

Yahweh is gracious, merciful, slow to anger, and of great loving kindness. ^8

Yahweh is good to all.  His tender mercies are over all his works. ^9

All your works will give thanks to you, Yahweh.  Your saints will extol you. ^10

They will speak of the glory of your kingdom, and talk about your power; ^11

to make known to the sons of men his mighty acts, the glory of the majesty of his kingdom. ^12

Your kingdom is an everlasting kingdom.  Your dominion endures throughout all generations.  Yahweh is faithful in all his words, and loving in all his deeds.{Some manuscripts omit these last two lines.} ^13

Yahweh upholds all who fall, and raises up all those who are bowed down. ^14

The eyes of all wait for you.  You give them their food in due season. ^15

You open your hand, and satisfy the desire of every living thing. ^16

Yahweh is righteous in all his ways, and gracious in all his works. ^17

Yahweh is near to all those who call on him, to all who call on him in truth. ^18

He will fulfill the desire of those who fear him. He also will hear their cry, and will save them. ^19

Yahweh preserves all those who love him, but all the wicked he will destroy. ^20

My mouth will speak the praise of Yahweh.  Let all flesh bless his holy name forever and ever. ^21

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