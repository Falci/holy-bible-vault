---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 24
verses: 34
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
## Chapter 24
Don't be envious of evil men; neither desire to be with them: ^1

for their hearts plot violence, and their lips talk about mischief. ^2

Through wisdom a house is built; by understanding it is established; ^3

by knowledge the rooms are filled with all rare and beautiful treasure. ^4

A wise man has great power; and a knowledgeable man increases strength; ^5

for by wise guidance you wage your war; and victory is in many advisors. ^6

Wisdom is too high for a fool:  he doesn't open his mouth in the gate. ^7

One who plots to do evil will be called a schemer. ^8

The schemes of folly are sin.  The mocker is detested by men. ^9

If you falter in the time of trouble, your strength is small. ^10

Rescue those who are being led away to death!  Indeed, hold back those who are staggering to the slaughter! ^11

If you say, "Behold, we didn't know this;" doesn't he who weighs the hearts consider it?  He who keeps your soul, doesn't he know it? Shall he not render to every man according to his work? ^12

My son, eat honey, for it is good; the droppings of the honeycomb, which are sweet to your taste: ^13

so you shall know wisdom to be to your soul; if you have found it, then there will be a reward, your hope will not be cut off. ^14

Don't lay in wait, wicked man, against the habitation of the righteous.  Don't destroy his resting place: ^15

for a righteous man falls seven times, and rises up again; but the wicked are overthrown by calamity. ^16

Don't rejoice when your enemy falls.  Don't let your heart be glad when he is overthrown; ^17

lest Yahweh see it, and it displease him, and he turn away his wrath from him. ^18

Don't fret yourself because of evildoers; neither be envious of the wicked: ^19

for there will be no reward to the evil man; and the lamp of the wicked shall be snuffed out. ^20

My son, fear Yahweh and the king.  Don't join those who are rebellious: ^21

for their calamity will rise suddenly; the destruction from them both--who knows? ^22

These also are sayings of the wise.  To show partiality in judgment is not good. ^23

He who says to the wicked, "You are righteous;" peoples shall curse him, and nations shall abhor him-- ^24

but it will go well with those who convict the guilty, and a rich blessing will come on them. ^25

An honest answer is like a kiss on the lips. ^26

Prepare your work outside, and get your fields ready. Afterwards, build your house. ^27

Don't be a witness against your neighbor without cause. Don't deceive with your lips. ^28

Don't say, "I will do to him as he has done to me; I will render to the man according to his work." ^29

I went by the field of the sluggard, by the vineyard of the man void of understanding; ^30

Behold, it was all grown over with thorns.  Its surface was covered with nettles, and its stone wall was broken down. ^31

Then I saw, and considered well.  I saw, and received instruction: ^32

a little sleep, a little slumber, a little folding of the hands to sleep; ^33

so shall your poverty come as a robber, and your want as an armed man. ^34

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