---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 5
verses: 23
---
# Proverbs 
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
## Chapter 5
My son, pay attention to my wisdom.  Turn your ear to my understanding: ^1

that you may maintain discretion, that your lips may preserve knowledge. ^2

For the lips of an adulteress drip honey.  Her mouth is smoother than oil, ^3

But in the end she is as bitter as wormwood, and as sharp as a two-edged sword. ^4

Her feet go down to death.  Her steps lead straight to Sheol. ^5

She gives no thought to the way of life.  Her ways are crooked, and she doesn't know it. ^6

Now therefore, my sons, listen to me.  Don't depart from the words of my mouth. ^7

Remove your way far from her.  Don't come near the door of her house, ^8

lest you give your honor to others, and your years to the cruel one; ^9

lest strangers feast on your wealth, and your labors enrich another man's house. ^10

You will groan at your latter end, when your flesh and your body are consumed, ^11

and say, "How I have hated instruction, and my heart despised reproof; ^12

neither have I obeyed the voice of my teachers, nor turned my ear to those who instructed me! ^13

I have come to the brink of utter ruin, in the midst of the gathered assembly." ^14

Drink water out of your own cistern, running water out of your own well. ^15

Should your springs overflow in the streets, streams of water in the public squares? ^16

Let them be for yourself alone, not for strangers with you. ^17

Let your spring be blessed.  Rejoice in the wife of your youth. ^18

A loving doe and a graceful deer--let her breasts satisfy you at all times.  Be captivated always with her love. ^19

For why should you, my son, be captivated with an adulteress? Why embrace the bosom of another? ^20

For the ways of man are before the eyes of Yahweh. He examines all his paths. ^21

The evil deeds of the wicked ensnare him.  The cords of his sin hold him firmly. ^22

He will die for lack of instruction.  In the greatness of his folly, he will go astray. ^23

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