---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 12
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
## Chapter 12
Whoever loves correction loves knowledge, but he who hates reproof is stupid. ^1

A good man shall obtain favor from Yahweh, but he will condemn a man of wicked devices. ^2

A man shall not be established by wickedness, but the root of the righteous shall not be moved. ^3

A worthy woman is the crown of her husband, but a disgraceful wife is as rottenness in his bones. ^4

The thoughts of the righteous are just, but the advice of the wicked is deceitful. ^5

The words of the wicked are about lying in wait for blood, but the speech of the upright rescues them. ^6

The wicked are overthrown, and are no more, but the house of the righteous shall stand. ^7

A man shall be commended according to his wisdom, but he who has a warped mind shall be despised. ^8

Better is he who is lightly esteemed, and has a servant, than he who honors himself, and lacks bread. ^9

A righteous man regards the life of his animal, but the tender mercies of the wicked are cruel. ^10

He who tills his land shall have plenty of bread, but he who chases fantasies is void of understanding. ^11

The wicked desires the plunder of evil men, but the root of the righteous flourishes. ^12

An evil man is trapped by sinfulness of lips, but the righteous shall come out of trouble. ^13

A man shall be satisfied with good by the fruit of his mouth. The work of a man's hands shall be rewarded to him. ^14

The way of a fool is right in his own eyes, but he who is wise listens to counsel. ^15

A fool shows his annoyance the same day, but one who overlooks an insult is prudent. ^16

He who is truthful testifies honestly, but a false witness lies. ^17

There is one who speaks rashly like the piercing of a sword, but the tongue of the wise heals. ^18

Truth's lips will be established forever, but a lying tongue is only momentary. ^19

Deceit is in the heart of those who plot evil, but joy comes to the promoters of peace. ^20

No mischief shall happen to the righteous, but the wicked shall be filled with evil. ^21

Lying lips are an abomination to Yahweh, but those who do the truth are his delight. ^22

A prudent man keeps his knowledge, but the hearts of fools proclaim foolishness. ^23

The hands of the diligent ones shall rule, but laziness ends in slave labor. ^24

Anxiety in a man's heart weighs it down, but a kind word makes it glad. ^25

A righteous person is cautious in friendship, but the way of the wicked leads them astray. ^26

The slothful man doesn't roast his game, but the possessions of diligent men are prized. ^27

In the way of righteousness is life; in its path there is no death. ^28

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