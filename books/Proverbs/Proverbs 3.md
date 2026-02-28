---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 3
verses: 35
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
## Chapter 3
My son, don't forget my teaching; but let your heart keep my commandments: ^1

for length of days, and years of life, and peace, will they add to you. ^2

Don't let kindness and truth forsake you.  Bind them around your neck.  Write them on the tablet of your heart. ^3

So you will find favor, and good understanding in the sight of [[people/YHVH|God]] and man. ^4

Trust in Yahweh with all your heart, and don't lean on your own understanding. ^5

In all your ways acknowledge him, and he will make your paths straight. ^6

Don't be wise in your own eyes.  Fear Yahweh, and depart from evil. ^7

It will be health to your body, and nourishment to your bones. ^8

Honor Yahweh with your substance, with the first fruits of all your increase: ^9

so your barns will be filled with plenty, and your vats will overflow with new wine. ^10

My son, don't despise Yahweh's discipline, neither be weary of his reproof: ^11

for whom Yahweh loves, he reproves; even as a father reproves the son in whom he delights. ^12

Happy is the man who finds wisdom, the man who gets understanding. ^13

For her good profit is better than getting silver, and her return is better than fine gold. ^14

She is more precious than rubies.  None of the things you can desire are to be compared to her. ^15

Length of days is in her right hand.  In her left hand are riches and honor. ^16

Her ways are ways of pleasantness.  All her paths are peace. ^17

She is a tree of life to those who lay hold of her. Happy is everyone who retains her. ^18

By wisdom Yahweh founded the earth.  By understanding, he established the heavens. ^19

By his knowledge, the depths were broken up, and the skies drop down the dew. ^20

My son, let them not depart from your eyes.  Keep sound wisdom and discretion: ^21

so they will be life to your soul, and grace for your neck. ^22

Then you shall walk in your way securely.  Your foot won't stumble. ^23

When you lie down, you will not be afraid.  Yes, you will lie down, and your sleep will be sweet. ^24

Don't be afraid of sudden fear, neither of the desolation of the wicked, when it comes: ^25

for Yahweh will be your confidence, and will keep your foot from being taken. ^26

Don't withhold good from those to whom it is due, when it is in the power of your hand to do it. ^27

Don't say to your neighbor, "Go, and come again; tomorrow I will give it to you," when you have it by you. ^28

Don't devise evil against your neighbor, seeing he dwells securely by you. ^29

Don't strive with a man without cause, if he has done you no harm. ^30

Don't envy the man of violence.  Choose none of his ways. ^31

For the perverse is an abomination to Yahweh, but his friendship is with the upright. ^32

Yahweh's curse is in the house of the wicked, but he blesses the habitation of the righteous. ^33

Surely he mocks the mockers, but he gives grace to the humble. ^34

The wise will inherit glory, but shame will be the promotion of fools. ^35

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