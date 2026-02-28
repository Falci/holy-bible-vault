---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 19
verses: 29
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
## Chapter 19
Better is the poor who walks in his integrity than he who is perverse in his lips and is a fool. ^1

It isn't good to have zeal without knowledge; nor being hasty with one's feet and missing the way. ^2

The foolishness of man subverts his way; his heart rages against Yahweh. ^3

Wealth adds many friends, but the poor is separated from his friend. ^4

A false witness shall not be unpunished.  He who pours out lies shall not go free. ^5

Many will entreat the favor of a ruler, and everyone is a friend to a man who gives gifts. ^6

All the relatives of the poor shun him:  how much more do his friends avoid him!  He pursues them with pleas, but they are gone. ^7

He who gets wisdom loves his own soul.  He who keeps understanding shall find good. ^8

A false witness shall not be unpunished.  He who utters lies shall perish. ^9

Delicate living is not appropriate for a fool, much less for a servant to have rule over princes. ^10

The discretion of a man makes him slow to anger. It is his glory to overlook an offense. ^11

The king's wrath is like the roaring of a lion, but his favor is like dew on the grass. ^12

A foolish son is the calamity of his father.  A wife's quarrels are a continual dripping. ^13

House and riches are an inheritance from fathers, but a prudent wife is from Yahweh. ^14

Slothfulness casts into a deep sleep.  The idle soul shall suffer hunger. ^15

He who keeps the commandment keeps his soul, but he who is contemptuous in his ways shall die. ^16

He who has pity on the poor lends to Yahweh; he will reward him. ^17

Discipline your son, for there is hope; don't be a willing party to his death. ^18

A hot-tempered man must pay the penalty, for if you rescue him, you must do it again. ^19

Listen to counsel and receive instruction, that you may be wise in your latter end. ^20

There are many plans in a man's heart, but Yahweh's counsel will prevail. ^21

That which makes a man to be desired is his kindness. A poor man is better than a liar. ^22

The fear of Yahweh leads to life, then contentment; he rests and will not be touched by trouble. ^23

The sluggard buries his hand in the dish; he will not so much as bring it to his mouth again. ^24

Flog a scoffer, and the simple will learn prudence; rebuke one who has understanding, and he will gain knowledge. ^25

He who robs his father and drives away his mother, is a son who causes shame and brings reproach. ^26

If you stop listening to instruction, my son, you will stray from the words of knowledge. ^27

A corrupt witness mocks justice, and the mouth of the wicked gulps down iniquity. ^28

Penalties are prepared for scoffers, and beatings for the backs of fools. ^29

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