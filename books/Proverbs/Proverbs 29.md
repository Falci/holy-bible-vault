---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 29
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
## Chapter 29
He who is often rebuked and stiffens his neck will be destroyed suddenly, with no remedy. ^1

When the righteous thrive, the people rejoice; but when the wicked rule, the people groan. ^2

Whoever loves wisdom brings joy to his father; but a companion of prostitutes squanders his wealth. ^3

The king by justice makes the land stable, but he who takes bribes tears it down. ^4

A man who flatters his neighbor spreads a net for his feet. ^5

An evil man is snared by his sin, but the righteous can sing and be glad. ^6

The righteous care about justice for the poor.  The wicked aren't concerned about knowledge. ^7

Mockers stir up a city, but wise men turn away anger. ^8

If a wise man goes to court with a foolish man, the fool rages or scoffs, and there is no peace. ^9

The bloodthirsty hate a man of integrity; and they seek the life of the upright. ^10

A fool vents all of his anger, but a wise man brings himself under control. ^11

If a ruler listens to lies, all of his officials are wicked. ^12

The poor man and the oppressor have this in common: Yahweh gives sight to the eyes of both. ^13

The king who fairly judges the poor, his throne shall be established forever. ^14

The rod of correction gives wisdom, but a child left to himself causes shame to his mother. ^15

When the wicked increase, sin increases; but the righteous will see their downfall. ^16

Correct your son, and he will give you peace; yes, he will bring delight to your soul. ^17

Where there is no revelation, the people cast off restraint; but one who keeps the law is blessed. ^18

A servant can't be corrected by words.  Though he understands, yet he will not respond. ^19

Do you see a man who is hasty in his words?  There is more hope for a fool than for him. ^20

He who pampers his servant from youth will have him become a son in the end. ^21

An angry man stirs up strife, and a wrathful man abounds in sin. ^22

A man's pride brings him low, but one of lowly spirit gains honor. ^23

Whoever is an accomplice of a thief is an enemy of his own soul. He takes an oath, but dares not testify. ^24

The fear of man proves to be a snare, but whoever puts his trust in Yahweh is kept safe. ^25

Many seek the ruler's favor, but a man's justice comes from Yahweh. ^26

A dishonest man detests the righteous, and the upright in their ways detest the wicked. ^27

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