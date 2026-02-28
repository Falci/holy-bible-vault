---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 28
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
## Chapter 28
The wicked flee when no one pursues; but the righteous are as bold as a lion. ^1

In rebellion, a land has many rulers, but order is maintained by a man of understanding and knowledge. ^2

A needy man who oppresses the poor is like a driving rain which leaves no crops. ^3

Those who forsake the law praise the wicked; but those who keep the law contend with them. ^4

Evil men don't understand justice; but those who seek Yahweh understand it fully. ^5

Better is the poor who walks in his integrity, than he who is perverse in his ways, and he is rich. ^6

Whoever keeps the law is a wise son; but he who is a companion of gluttons shames his father. ^7

He who increases his wealth by excessive interest gathers it for one who has pity on the poor. ^8

He who turns away his ear from hearing the law, even his prayer is an abomination. ^9

Whoever causes the upright to go astray in an evil way, he will fall into his own trap; but the blameless will inherit good. ^10

The rich man is wise in his own eyes; but the poor who has understanding sees through him. ^11

When the righteous triumph, there is great glory; but when the wicked rise, men hide themselves. ^12

He who conceals his sins doesn't prosper, but whoever confesses and renounces them finds mercy. ^13

Blessed is the man who always fears; but one who hardens his heart falls into trouble. ^14

As a roaring lion or a charging bear, so is a wicked ruler over helpless people. ^15

A tyrannical ruler lacks judgment.  One who hates ill-gotten gain will have long days. ^16

A man who is tormented by life blood will be a fugitive until death; no one will support him. ^17

Whoever walks blamelessly is kept safe; but one with perverse ways will fall suddenly. ^18

One who works his land will have an abundance of food; but one who chases fantasies will have his fill of poverty. ^19

A faithful man is rich with blessings; but one who is eager to be rich will not go unpunished. ^20

To show partiality is not good; yet a man will do wrong for a piece of bread. ^21

A stingy man hurries after riches, and doesn't know that poverty waits for him. ^22

One who rebukes a man will afterward find more favor than one who flatters with the tongue. ^23

Whoever robs his father or his mother, and says, "It's not wrong." He is a partner with a destroyer. ^24

One who is greedy stirs up strife; but one who trusts in Yahweh will prosper. ^25

One who trusts in himself is a fool; but one who walks in wisdom is kept safe. ^26

One who gives to the poor has no lack; but one who closes his eyes will have many curses. ^27

When the wicked rise, men hide themselves; but when they perish, the righteous thrive. ^28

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