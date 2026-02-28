---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 27
verses: 27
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
## Chapter 27
Don't boast about tomorrow; for you don't know what a day may bring forth. ^1

Let another man praise you, and not your own mouth; a stranger, and not your own lips. ^2

A stone is heavy, and sand is a burden; but a fool's provocation is heavier than both. ^3

Wrath is cruel, and anger is overwhelming; but who is able to stand before jealousy? ^4

Better is open rebuke than hidden love. ^5

Faithful are the wounds of a friend; although the kisses of an enemy are profuse. ^6

A full soul loathes a honeycomb; but to a hungry soul, every bitter thing is sweet. ^7

As a bird that wanders from her nest, so is a man who wanders from his home. ^8

Perfume and incense bring joy to the heart; so does earnest counsel from a man's friend. ^9

Don't forsake your friend and your father's friend. Don't go to your brother's house in the day of your disaster: better is a neighbor who is near than a distant brother. ^10

Be wise, my son, and bring joy to my heart, then I can answer my tormentor. ^11

A prudent man sees danger and takes refuge; but the simple pass on, and suffer for it. ^12

Take his garment when he puts up collateral for a stranger. Hold it for a wayward woman! ^13

He who blesses his neighbor with a loud voice early in the morning, it will be taken as a curse by him. ^14

A continual dropping on a rainy day and a contentious wife are alike: ^15

restraining her is like restraining the wind, or like grasping oil in his right hand. ^16

Iron sharpens iron; so a man sharpens his friend's countenance. ^17

Whoever tends the fig tree shall eat its fruit. He who looks after his master shall be honored. ^18

As water reflects a face, so a man's heart reflects the man. ^19

Sheol and Abaddon are never satisfied; and a man's eyes are never satisfied. ^20

The crucible is for silver, and the furnace for gold; but man is refined by his praise. ^21

Though you grind a fool in a mortar with a pestle along with grain, yet his foolishness will not be removed from him. ^22

Know well the state of your flocks, and pay attention to your herds: ^23

for riches are not forever, nor does even the crown endure to all generations. ^24

The hay is removed, and the new growth appears, the grasses of the hills are gathered in. ^25

The lambs are for your clothing, and the goats are the price of a field. ^26

There will be plenty of goats' milk for your food, for your family's food, and for the nourishment of your servant girls. ^27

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