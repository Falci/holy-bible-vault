---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 4
verses: 32
---
# Ephesians 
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
## Chapter 4
I therefore, the prisoner in the [[people/YHVH|Lord]], beg you to walk worthily of the calling with which you were called, ^1

with all lowliness and humility, with patience, bearing with one another in love; ^2

being eager to keep the unity of the Spirit in the bond of peace. ^3

There is one body, and one Spirit, even as you also were called in one hope of your calling; ^4

one [[people/YHVH|Lord]], one faith, one baptism, ^5

one [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] of all, who is over all, and through all, and in us all. ^6

But to each one of us was the grace given according to the measure of the gift of [[people/YHVH|Christ]]. ^7

Therefore he says, "When he ascended on high, he led captivity captive, and gave gifts to men."{Psalm 68:18} ^8

Now this, "He ascended," what is it but that he also first descended into the lower parts of the earth? ^9

He who descended is the one who also ascended far above all the heavens, that he might fill all things. ^10

He gave some to be apostles; and some, prophets; and some, evangelists; and some, shepherds{or, pastors} and teachers; ^11

for the perfecting of the saints, to the work of serving, to the building up of the body of [[people/YHVH|Christ]]; ^12

until we all attain to the unity of the faith, and of the knowledge of the [[people/YHVH|Son of God]], to a full grown man, to the measure of the stature of the fullness of [[people/YHVH|Christ]]; ^13

that we may no longer be children, tossed back and forth and carried about with every wind of doctrine, by the trickery of men, in craftiness, after the wiles of error; ^14

but speaking truth in love, we may grow up in all things into him, who is the head, [[people/YHVH|Christ]]; ^15

from whom all the body, being fitted and knit together through that which every joint supplies, according to the working in measure of each individual part, makes the body increase to the building up of itself in love. ^16

This I say therefore, and testify in the [[people/YHVH|Lord]], that you no longer walk as the rest of the Gentiles also walk, in the futility of their mind, ^17

being darkened in their understanding, alienated from the life of [[people/YHVH|God]], because of the ignorance that is in them, because of the hardening of their hearts; ^18

who having become callous gave themselves up to lust, to work all uncleanness with greediness. ^19

But you did not learn [[people/YHVH|Christ]] that way; ^20

if indeed you heard him, and were taught in him, even as truth is in [[people/YHVH|Jesus]]: ^21

that you put away, as concerning your former way of life, the old man, that grows corrupt after the lusts of deceit; ^22

and that you be renewed in the spirit of your mind, ^23

and put on the new man, who in the likeness of [[people/YHVH|God]] has been created in righteousness and holiness of truth. ^24

Therefore, putting away falsehood, speak truth each one with his neighbor.  For we are members of one another. ^25

"Be angry, and don't sin."{Psalm 4:4} Don't let the sun go down on your wrath, ^26

neither give place to [[people/Satan|the devil]]. ^27

Let him who stole steal no more; but rather let him labor, working with his hands the thing that is good, that he may have something to give to him who has need. ^28

Let no corrupt speech proceed out of your mouth, but such as is good for building up as the need may be, that it may give grace to those who hear. ^29

Don't grieve the Holy Spirit of [[people/YHVH|God]], in whom you were sealed for the day of redemption. ^30

Let all bitterness, wrath, anger, outcry, and slander, be put away from you, with all malice. ^31

And be kind to one another, tenderhearted, forgiving each other, just as [[people/YHVH|God]] also in [[people/YHVH|Christ]] forgave you. ^32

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