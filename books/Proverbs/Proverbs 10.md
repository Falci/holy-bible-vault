---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 10
verses: 32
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
## Chapter 10
The proverbs of [[people/Solomon|Solomon]].  A wise son makes a glad father; but a foolish son brings grief to his mother. ^1

Treasures of wickedness profit nothing, but righteousness delivers from death. ^2

Yahweh will not allow the soul of the righteous to go hungry, but he thrusts away the desire of the wicked. ^3

He becomes poor who works with a lazy hand, but the hand of the diligent brings wealth. ^4

He who gathers in summer is a wise son, but he who sleeps during the harvest is a son who causes shame. ^5

Blessings are on the head of the righteous, but violence covers the mouth of the wicked. ^6

The memory of the righteous is blessed, but the name of the wicked will rot. ^7

The wise in heart accept commandments, but a chattering fool will fall. ^8

He who walks blamelessly walks surely, but he who perverts his ways will be found out. ^9

One winking with the eye causes sorrow, but a chattering fool will fall. ^10

The mouth of the righteous is a spring of life, but violence covers the mouth of the wicked. ^11

Hatred stirs up strife, but love covers all wrongs. ^12

Wisdom is found on the lips of him who has discernment, but a rod is for the back of him who is void of understanding. ^13

Wise men lay up knowledge, but the mouth of the foolish is near ruin. ^14

The rich man's wealth is his strong city.  The destruction of the poor is their poverty. ^15

The labor of the righteous leads to life.  The increase of the wicked leads to sin. ^16

He is in the way of life who heeds correction, but he who forsakes reproof leads others astray. ^17

He who hides hatred has lying lips.  He who utters a slander is a fool. ^18

In the multitude of words there is no lack of disobedience, but he who restrains his lips does wisely. ^19

The tongue of the righteous is like choice silver. The heart of the wicked is of little worth. ^20

The lips of the righteous feed many, but the foolish die for lack of understanding. ^21

Yahweh's blessing brings wealth, and he adds no trouble to it. ^22

It is a fool's pleasure to do wickedness, but wisdom is a man of understanding's pleasure. ^23

What the wicked fear, will overtake them, but the desire of the righteous will be granted. ^24

When the whirlwind passes, the wicked is no more; but the righteous stand firm forever. ^25

As vinegar to the teeth, and as smoke to the eyes, so is the sluggard to those who send him. ^26

The fear of Yahweh prolongs days, but the years of the wicked shall be shortened. ^27

The prospect of the righteous is joy, but the hope of the wicked will perish. ^28

The way of Yahweh is a stronghold to the upright, but it is a destruction to the workers of iniquity. ^29

The righteous will never be removed, but the wicked will not dwell in the land. ^30

The mouth of the righteous brings forth wisdom, but the perverse tongue will be cut off. ^31

The lips of the righteous know what is acceptable, but the mouth of the wicked is perverse. ^32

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