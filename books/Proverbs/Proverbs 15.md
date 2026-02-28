---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 15
verses: 33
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
## Chapter 15
A gentle answer turns away wrath, but a harsh word stirs up anger. ^1

The tongue of the wise commends knowledge, but the mouth of fools gush out folly. ^2

Yahweh's eyes are everywhere, keeping watch on the evil and the good. ^3

A gentle tongue is a tree of life, but deceit in it crushes the spirit. ^4

A fool despises his father's correction, but he who heeds reproof shows prudence. ^5

In the house of the righteous is much treasure, but the income of the wicked brings trouble. ^6

The lips of the wise spread knowledge; not so with the heart of fools. ^7

The sacrifice made by the wicked is an abomination to Yahweh, but the prayer of the upright is his delight. ^8

The way of the wicked is an abomination to Yahweh, but he loves him who follows after righteousness. ^9

There is stern discipline for one who forsakes the way: whoever hates reproof shall die. ^10

Sheol and Abaddon are before Yahweh--how much more then the hearts of the children of men! ^11

A scoffer doesn't love to be reproved; he will not go to the wise. ^12

A glad heart makes a cheerful face; but an aching heart breaks the spirit. ^13

The heart of one who has understanding seeks knowledge, but the mouths of fools feed on folly. ^14

All the days of the afflicted are wretched, but one who has a cheerful heart enjoys a continual feast. ^15

Better is little, with the fear of Yahweh, than great treasure with trouble. ^16

Better is a dinner of herbs, where love is, than a fattened calf with hatred. ^17

A wrathful man stirs up contention, but one who is slow to anger appeases strife. ^18

The way of the sluggard is like a thorn patch, but the path of the upright is a highway. ^19

A wise son makes a father glad, but a foolish man despises his mother. ^20

Folly is joy to one who is void of wisdom, but a man of understanding keeps his way straight. ^21

Where there is no counsel, plans fail; but in a multitude of counselors they are established. ^22

Joy comes to a man with the reply of his mouth. How good is a word at the right time! ^23

The path of life leads upward for the wise, to keep him from going downward to Sheol. ^24

Yahweh will uproot the house of the proud, but he will keep the widow's borders intact. ^25

Yahweh detests the thoughts of the wicked, but the thoughts of the pure are pleasing. ^26

He who is greedy for gain troubles his own house, but he who hates bribes will live. ^27

The heart of the righteous weighs answers, but the mouth of the wicked gushes out evil. ^28

Yahweh is far from the wicked, but he hears the prayer of the righteous. ^29

The light of the eyes rejoices the heart.  Good news gives health to the bones. ^30

The ear that listens to reproof lives, and will be at home among the wise. ^31

He who refuses correction despises his own soul, but he who listens to reproof gets understanding. ^32

The fear of Yahweh teaches wisdom.  Before honor is humility. ^33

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