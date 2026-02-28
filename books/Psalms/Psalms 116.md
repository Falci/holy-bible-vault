---
type: chapter
book: Psalms 
book_id: 19 
chapter: 116
verses: 19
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
## Chapter 116
I love Yahweh, because he listens to my voice, and my cries for mercy. ^1

Because he has turned his ear to me, therefore I will call on him as long as I live. ^2

The cords of death surrounded me, the pains of Sheol got a hold of me.  I found trouble and sorrow. ^3

Then called I on the name of Yahweh:  "Yahweh, I beg you, deliver my soul." ^4

Gracious is Yahweh, and righteous; yes, our [[people/YHVH|God]] is merciful. ^5

Yahweh preserves the simple.  I was brought low, and he saved me. ^6

Return to your rest, my soul, for Yahweh has dealt bountifully with you. ^7

For you have delivered my soul from death, my eyes from tears, and my feet from falling. ^8

I will walk before Yahweh in the land of the living. ^9

I believed, therefore I said, "I was greatly afflicted." ^10

I said in my haste, "All men are liars." ^11

What will I give to Yahweh for all his benefits toward me? ^12

I will take the cup of salvation, and call on the name of Yahweh. ^13

I will pay my vows to Yahweh, yes, in the presence of all his people. ^14

Precious in the sight of Yahweh is the death of his saints. ^15

Yahweh, truly I am your servant.  I am your servant, the son of your handmaid.  You have freed me from my chains. ^16

I will offer to you the sacrifice of thanksgiving, and will call on the name of Yahweh. ^17

I will pay my vows to Yahweh, yes, in the presence of all his people, ^18

in the courts of Yahweh's house, in the midst of you, Jerusalem. Praise Yah! ^19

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