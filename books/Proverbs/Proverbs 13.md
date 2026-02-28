---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 13
verses: 25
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
## Chapter 13
A wise son listens to his father's instruction, but a scoffer doesn't listen to rebuke. ^1

By the fruit of his lips, a man enjoys good things; but the unfaithful crave violence. ^2

He who guards his mouth guards his soul.  One who opens wide his lips comes to ruin. ^3

The soul of the sluggard desires, and has nothing, but the desire of the diligent shall be fully satisfied. ^4

A righteous man hates lies, but a wicked man brings shame and disgrace. ^5

Righteousness guards the way of integrity, but wickedness overthrows the sinner. ^6

There are some who pretend to be rich, yet have nothing. There are some who pretend to be poor, yet have great wealth. ^7

The ransom of a man's life is his riches, but the poor hear no threats. ^8

The light of the righteous shines brightly, but the lamp of the wicked is snuffed out. ^9

Pride only breeds quarrels, but with ones who take advice is wisdom. ^10

Wealth gained dishonestly dwindles away, but he who gathers by hand makes it grow. ^11

Hope deferred makes the heart sick, but when longing is fulfilled, it is a tree of life. ^12

Whoever despises instruction will pay for it, but he who respects a command will be rewarded. ^13

The teaching of the wise is a spring of life, to turn from the snares of death. ^14

Good understanding wins favor; but the way of the unfaithful is hard. ^15

Every prudent man acts from knowledge, but a fool exposes folly. ^16

A wicked messenger falls into trouble, but a trustworthy envoy gains healing. ^17

Poverty and shame come to him who refuses discipline, but he who heeds correction shall be honored. ^18

Longing fulfilled is sweet to the soul, but fools detest turning from evil. ^19

One who walks with wise men grows wise, but a companion of fools suffers harm. ^20

Misfortune pursues sinners, but prosperity rewards the righteous. ^21

A good man leaves an inheritance to his children's children, but the wealth of the sinner is stored for the righteous. ^22

An abundance of food is in poor people's fields, but injustice sweeps it away. ^23

One who spares the rod hates his son, but one who loves him is careful to discipline him. ^24

The righteous one eats to the satisfying of his soul, but the belly of the wicked goes hungry. ^25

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