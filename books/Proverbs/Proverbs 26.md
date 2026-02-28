---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 26
verses: 28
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
## Chapter 26
Like snow in summer, and as rain in harvest, so honor is not fitting for a fool. ^1

Like a fluttering sparrow, like a darting swallow, so the undeserved curse doesn't come to rest. ^2

A whip is for the horse, a bridle for the donkey, and a rod for the back of fools! ^3

Don't answer a fool according to his folly, lest you also be like him. ^4

Answer a fool according to his folly, lest he be wise in his own eyes. ^5

One who sends a message by the hand of a fool is cutting off feet and drinking violence. ^6

Like the legs of the lame that hang loose:  so is a parable in the mouth of fools. ^7

As one who binds a stone in a sling, so is he who gives honor to a fool. ^8

Like a thornbush that goes into the hand of a drunkard, so is a parable in the mouth of fools. ^9

As an archer who wounds all, so is he who hires a fool or he who hires those who pass by. ^10

As a dog that returns to his vomit, so is a fool who repeats his folly. ^11

Do you see a man wise in his own eyes?  There is more hope for a fool than for him. ^12

The sluggard says, "There is a lion in the road! A fierce lion roams the streets!" ^13

As the door turns on its hinges, so does the sluggard on his bed. ^14

The sluggard buries his hand in the dish.  He is too lazy to bring it back to his mouth. ^15

The sluggard is wiser in his own eyes than seven men who answer with discretion. ^16

Like one who grabs a dog's ears is one who passes by and meddles in a quarrel not his own. ^17

Like a madman who shoots firebrands, arrows, and death, ^18

is the man who deceives his neighbor and says, "Am I not joking?" ^19

For lack of wood a fire goes out.  Without gossip, a quarrel dies down. ^20

As coals are to hot embers, and wood to fire, so is a contentious man to kindling strife. ^21

The words of a whisperer are as dainty morsels, they go down into the innermost parts. ^22

Like silver dross on an earthen vessel are the lips of a fervent one with an evil heart. ^23

A malicious man disguises himself with his lips, but he harbors evil in his heart. ^24

When his speech is charming, don't believe him; for there are seven abominations in his heart. ^25

His malice may be concealed by deception, but his wickedness will be exposed in the assembly. ^26

Whoever digs a pit shall fall into it.  Whoever rolls a stone, it will come back on him. ^27

A lying tongue hates those it hurts; and a flattering mouth works ruin. ^28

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