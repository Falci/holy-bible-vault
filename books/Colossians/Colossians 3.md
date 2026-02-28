---
type: chapter
book: Colossians 
book_id: 51 
chapter: 3
verses: 25
---
# Colossians 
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
## Chapter 3
If then you were raised together with [[people/YHVH|Christ]], seek the things that are above, where Christ is, seated on the right hand of [[people/YHVH_2|God]]. ^1

Set your mind on the things that are above, not on the things that are on the earth. ^2

For you died, and your life is hidden with [[people/YHVH|Christ]] in [[people/YHVH_2|God]]. ^3

When [[people/YHVH|Christ]], our life, is revealed, then you will also be revealed with him in glory. ^4

Put to death therefore your members which are on the earth: sexual immorality, uncleanness, depraved passion, evil desire, and covetousness, which is idolatry; ^5

for which things' sake the wrath of [[people/YHVH|God]] comes on the children of disobedience. ^6

You also once walked in those, when you lived in them; ^7

but now you also put them all away:  anger, wrath, malice, slander, and shameful speaking out of your mouth. ^8

Don't lie to one another, seeing that you have put off the old man with his doings, ^9

and have put on the new man, who is being renewed in knowledge after the image of his Creator, ^10

where there can't be Greek and Jew, circumcision and uncircumcision, barbarian, Scythian, bondservant, freeman; but [[people/YHVH|Christ]] is all, and in all. ^11

Put on therefore, as [[people/YHVH|God]]'s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance; ^12

bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do. ^13

Above all these things, walk in love, which is the bond of perfection. ^14

And let the peace of God rule in your hearts, to which also you were called in one body; and be thankful. ^15

Let the word of [[people/YHVH|Christ]] dwell in you richly; in all wisdom teaching and admonishing one another with psalms, hymns, and spiritual songs, singing with grace in your heart to the Lord. ^16

Whatever you do, in word or in deed, do all in the name of the [[people/YHVH|Lord Jesus]], giving thanks to God the Father, through him. ^17

Wives, be in subjection to your husbands, as is fitting in the [[people/YHVH|Lord]]. ^18

Husbands, love your wives, and don't be bitter against them. ^19

Children, obey your parents in all things, for this pleases the [[people/YHVH|Lord]]. ^20

Fathers, don't provoke your children, so that they won't be discouraged. ^21

Servants, obey in all things those who are your masters according to the flesh, not just when they are looking, as men pleasers, but in singleness of heart, fearing God. ^22

And whatever you do, work heartily, as for the [[people/YHVH|Lord]], and not for men, ^23

knowing that from the [[people/YHVH|Lord]] you will receive the reward of the inheritance; for you serve [[people/YHVH|the Lord Christ]]. ^24

But he who does wrong will receive again for the wrong that he has done, and there is no partiality. ^25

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