---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 25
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
## Chapter 25
These also are proverbs of [[people/Solomon|Solomon]], which the men of [[people/Hezekiah|Hezekiah]] king of Judah copied out. ^1

It is the glory of [[people/YHVH|God]] to conceal a thing, but the glory of kings is to search out a matter. ^2

As the heavens for height, and the earth for depth, so the hearts of kings are unsearchable. ^3

Take away the dross from the silver, and material comes out for the refiner; ^4

Take away the wicked from the king's presence, and his throne will be established in righteousness. ^5

Don't exalt yourself in the presence of the king, or claim a place among great men; ^6

for it is better that it be said to you, "Come up here," than that you should be put lower in the presence of the prince, whom your eyes have seen. ^7

Don't be hasty in bringing charges to court.  What will you do in the end when your neighbor shames you? ^8

Debate your case with your neighbor, and don't betray the confidence of another; ^9

lest one who hears it put you to shame, and your bad reputation never depart. ^10

A word fitly spoken is like apples of gold in settings of silver. ^11

As an earring of gold, and an ornament of fine gold, so is a wise reprover to an obedient ear. ^12

As the cold of snow in the time of harvest, so is a faithful messenger to those who send him; for he refreshes the soul of his masters. ^13

As clouds and wind without rain, so is he who boasts of gifts deceptively. ^14

By patience a ruler is persuaded.  A soft tongue breaks the bone. ^15

Have you found honey?  Eat as much as is sufficient for you, lest you eat too much, and vomit it. ^16

Let your foot be seldom in your neighbor's house, lest he be weary of you, and hate you. ^17

A man who gives false testimony against his neighbor is like a club, a sword, or a sharp arrow. ^18

Confidence in someone unfaithful in time of trouble is like a bad tooth, or a lame foot. ^19

As one who takes away a garment in cold weather, or vinegar on soda, so is one who sings songs to a heavy heart. ^20

If your enemy is hungry, give him food to eat.  If he is thirsty, give him water to drink: ^21

for you will heap coals of fire on his head, and Yahweh will reward you. ^22

The north wind brings forth rain:  so a backbiting tongue brings an angry face. ^23

It is better to dwell in the corner of the housetop, than to share a house with a contentious woman. ^24

Like cold water to a thirsty soul, so is good news from a far country. ^25

Like a muddied spring, and a polluted well, so is a righteous man who gives way before the wicked. ^26

It is not good to eat much honey; nor is it honorable to seek one's own honor. ^27

Like a city that is broken down and without walls is a man whose spirit is without restraint. ^28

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