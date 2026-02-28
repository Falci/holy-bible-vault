---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 14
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
## Chapter 14
Every wise woman builds her house, but the foolish one tears it down with her own hands. ^1

He who walks in his uprightness fears Yahweh, but he who is perverse in his ways despises him. ^2

The fool's talk brings a rod to his back, but the lips of the wise protect them. ^3

Where no oxen are, the crib is clean, but much increase is by the strength of the ox. ^4

A truthful witness will not lie, but a false witness pours out lies. ^5

A scoffer seeks wisdom, and doesn't find it, but knowledge comes easily to a discerning person. ^6

Stay away from a foolish man, for you won't find knowledge on his lips. ^7

The wisdom of the prudent is to think about his way, but the folly of fools is deceit. ^8

Fools mock at making atonement for sins, but among the upright there is good will. ^9

The heart knows its own bitterness and joy; he will not share these with a stranger. ^10

The house of the wicked will be overthrown, but the tent of the upright will flourish. ^11

There is a way which seems right to a man, but in the end it leads to death. ^12

Even in laughter the heart may be sorrowful, and mirth may end in heaviness. ^13

The unfaithful will be repaid for his own ways; likewise a good man will be rewarded for his ways. ^14

A simple man believes everything, but the prudent man carefully considers his ways. ^15

A wise man fears, and shuns evil, but the fool is hotheaded and reckless. ^16

He who is quick to become angry will commit folly, and a crafty man is hated. ^17

The simple inherit folly, but the prudent are crowned with knowledge. ^18

The evil bow down before the good, and the wicked at the gates of the righteous. ^19

The poor person is shunned even by his own neighbor, but the rich person has many friends. ^20

He who despises his neighbor sins, but blessed is he who has pity on the poor. ^21

Don't they go astray who plot evil?  But love and faithfulness belong to those who plan good. ^22

In all hard work there is profit, but the talk of the lips leads only to poverty. ^23

The crown of the wise is their riches, but the folly of fools crowns them with folly. ^24

A truthful witness saves souls, but a false witness is deceitful. ^25

In the fear of Yahweh is a secure fortress, and he will be a refuge for his children. ^26

The fear of Yahweh is a fountain of life, turning people from the snares of death. ^27

In the multitude of people is the king's glory, but in the lack of people is the destruction of the prince. ^28

He who is slow to anger has great understanding, but he who has a quick temper displays folly. ^29

The life of the body is a heart at peace, but envy rots the bones. ^30

He who oppresses the poor shows contempt for his [[people/YHVH|Maker]], but he who is kind to the needy honors him. ^31

The wicked is brought down in his calamity, but in death, the righteous has a refuge. ^32

Wisdom rests in the heart of one who has understanding, and is even made known in the inward part of fools. ^33

Righteousness exalts a nation, but sin is a disgrace to any people. ^34

The king's favor is toward a servant who deals wisely, but his wrath is toward one who causes shame. ^35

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