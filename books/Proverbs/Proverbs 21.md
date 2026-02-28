---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 21
verses: 31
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
## Chapter 21
The king's heart is in Yahweh's hand like the watercourses. He turns it wherever he desires. ^1

Every way of a man is right in his own eyes, but Yahweh weighs the hearts. ^2

To do righteousness and justice is more acceptable to Yahweh than sacrifice. ^3

A high look, and a proud heart, the lamp of the wicked, is sin. ^4

The plans of the diligent surely lead to profit; and everyone who is hasty surely rushes to poverty. ^5

Getting treasures by a lying tongue is a fleeting vapor for those who seek death. ^6

The violence of the wicked will drive them away, because they refuse to do what is right. ^7

The way of the guilty is devious, but the conduct of the innocent is upright. ^8

It is better to dwell in the corner of the housetop, than to share a house with a contentious woman. ^9

The soul of the wicked desires evil; his neighbor finds no mercy in his eyes. ^10

When the mocker is punished, the simple gains wisdom. When the wise is instructed, he receives knowledge. ^11

The Righteous One considers the house of the wicked, and brings the wicked to ruin. ^12

Whoever stops his ears at the cry of the poor, he will also cry out, but shall not be heard. ^13

A gift in secret pacifies anger; and a bribe in the cloak, strong wrath. ^14

It is joy to the righteous to do justice; but it is a destruction to the workers of iniquity. ^15

The man who wanders out of the way of understanding shall rest in the assembly of the dead. ^16

He who loves pleasure shall be a poor man.  He who loves wine and oil shall not be rich. ^17

The wicked is a ransom for the righteous; the treacherous for the upright. ^18

It is better to dwell in a desert land, than with a contentious and fretful woman. ^19

There is precious treasure and oil in the dwelling of the wise; but a foolish man swallows it up. ^20

He who follows after righteousness and kindness finds life, righteousness, and honor. ^21

A wise man scales the city of the mighty, and brings down the strength of its confidence. ^22

Whoever guards his mouth and his tongue keeps his soul from troubles. ^23

The proud and haughty man, "scoffer" is his name; he works in the arrogance of pride. ^24

The desire of the sluggard kills him, for his hands refuse to labor. ^25

There are those who covet greedily all day long; but the righteous give and don't withhold. ^26

The sacrifice of the wicked is an abomination:  how much more, when he brings it with a wicked mind! ^27

A false witness will perish, and a man who listens speaks to eternity. ^28

A wicked man hardens his face; but as for the upright, he establishes his ways. ^29

There is no wisdom nor understanding nor counsel against Yahweh. ^30

The horse is prepared for the day of battle; but victory is with Yahweh. ^31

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