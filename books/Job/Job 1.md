---
type: chapter
book: Job 
book_id: 18 
chapter: 1
verses: 22
---
# Job 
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
## Chapter 1
There was a man in the land of Uz, whose name was [[people/Job|Job]]. That man was blameless and upright, and one who feared [[people/YHVH|God]], and turned away from evil. ^1

There were born to him seven sons and three daughters. ^2

His possessions also were seven thousand sheep, three thousand camels, five hundred yoke of oxen, five hundred female donkeys, and a very great household; so that this man was the greatest of all the children of the east. ^3

His sons went and held a feast in the house of each one on his birthday; and they sent and called for their three sisters to eat and to drink with them. ^4

It was so, when the days of their feasting had run their course, that [[people/Job|Job]] sent and sanctified them, and rose up early in the morning, and offered burnt offerings according to the number of them all. For Job said, "It may be that my sons have sinned, and renounced [[people/YHVH|God]] in their hearts."  Thus did Job continually. ^5

Now it happened on the day when the [[people/YHVH|God]]'s sons came to present themselves before Yahweh, that [[people/Satan|Satan]] also came among them. ^6

Yahweh said to [[people/Satan|Satan]], "Where have you come from?" Then Satan answered Yahweh, and said, "From going back and forth in the earth, and from walking up and down in it." ^7

Yahweh said to [[people/Satan|Satan]], "Have you considered my servant, Job?  For there is none like him in the earth, a blameless and an upright man, one who fears [[people/YHVH|God]], and turns away from evil." ^8

Then [[people/Satan|Satan]] answered Yahweh, and said, "Does [[people/Job|Job]] fear [[people/YHVH|God]] for nothing? ^9

Haven't you made a hedge around him, and around his house, and around all that he has, on every side?  You have blessed the work of his hands, and his substance is increased in the land. ^10

But put forth your hand now, and touch all that he has, and he will renounce you to your face." ^11

Yahweh said to [[people/Satan|Satan]], "Behold, all that he has is in your power. Only on himself don't put forth your hand."  So Satan went forth from the presence of Yahweh. ^12

It fell on a day when his sons and his daughters were eating and drinking wine in their eldest brother's house, ^13

that there came a messenger to [[people/Job|Job]], and said, "The oxen were plowing, and the donkeys feeding beside them, ^14

and the Sabeans attacked, and took them away.  Yes, they have killed the servants with the edge of the sword, and I alone have escaped to tell you." ^15

While he was still speaking, there also came another, and said, "The fire of [[people/YHVH|God]] has fallen from the sky, and has burned up the sheep and the servants, and consumed them, and I alone have escaped to tell you." ^16

While he was still speaking, there came also another, and said, "The Chaldeans made three bands, and swept down on the camels, and have taken them away, yes, and killed the servants with the edge of the sword; and I alone have escaped to tell you." ^17

While he was still speaking, there came also another, and said, "Your sons and your daughters were eating and drinking wine in their eldest brother's house, ^18

and behold, there came a great wind from the wilderness, and struck the four corners of the house, and it fell on the young men, and they are dead.  I alone have escaped to tell you." ^19

Then [[people/Job|Job]] arose, and tore his robe, and shaved his head, and fell down on the ground, and worshiped. ^20

He said, "Naked I came out of my mother's womb, and naked shall I return there.  Yahweh gave, and Yahweh has taken away. Blessed be the name of Yahweh." ^21

In all this, [[people/Job|Job]] did not sin, nor charge [[people/YHVH|God]] with wrongdoing. ^22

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