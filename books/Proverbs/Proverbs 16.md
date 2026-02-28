---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 16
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
## Chapter 16
The plans of the heart belong to man, but the answer of the tongue is from Yahweh. ^1

All the ways of a man are clean in his own eyes; but Yahweh weighs the motives. ^2

Commit your deeds to Yahweh, and your plans shall succeed. ^3

Yahweh has made everything for its own end--yes, even the wicked for the day of evil. ^4

Everyone who is proud in heart is an abomination to Yahweh: they shall certainly not be unpunished. ^5

By mercy and truth iniquity is atoned for.  By the fear of Yahweh men depart from evil. ^6

When a man's ways please Yahweh, he makes even his enemies to be at peace with him. ^7

Better is a little with righteousness, than great revenues with injustice. ^8

A man's heart plans his course, but Yahweh directs his steps. ^9

Inspired judgments are on the lips of the king. He shall not betray his mouth. ^10

Honest balances and scales are Yahweh's; all the weights in the bag are his work. ^11

It is an abomination for kings to do wrong, for the throne is established by righteousness. ^12

Righteous lips are the delight of kings.  They value one who speaks the truth. ^13

The king's wrath is a messenger of death, but a wise man will pacify it. ^14

In the light of the king's face is life.  His favor is like a cloud of the spring rain. ^15

How much better it is to get wisdom than gold!  Yes, to get understanding is to be chosen rather than silver. ^16

The highway of the upright is to depart from evil. He who keeps his way preserves his soul. ^17

Pride goes before destruction, and a haughty spirit before a fall. ^18

It is better to be of a lowly spirit with the poor, than to divide the plunder with the proud. ^19

He who heeds the Word finds prosperity.  Whoever trusts in Yahweh is blessed. ^20

The wise in heart shall be called prudent.  Pleasantness of the lips promotes instruction. ^21

Understanding is a fountain of life to one who has it, but the punishment of fools is their folly. ^22

The heart of the wise instructs his mouth, and adds learning to his lips. ^23

Pleasant words are a honeycomb, sweet to the soul, and health to the bones. ^24

There is a way which seems right to a man, but in the end it leads to death. ^25

The appetite of the laboring man labors for him; for his mouth urges him on. ^26

A worthless man devises mischief.  His speech is like a scorching fire. ^27

A perverse man stirs up strife.  A whisperer separates close friends. ^28

A man of violence entices his neighbor, and leads him in a way that is not good. ^29

One who winks his eyes to plot perversities, one who compresses his lips, is bent on evil. ^30

Gray hair is a crown of glory.  It is attained by a life of righteousness. ^31

One who is slow to anger is better than the mighty; one who rules his spirit, than he who takes a city. ^32

The lot is cast into the lap, but its every decision is from Yahweh. ^33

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