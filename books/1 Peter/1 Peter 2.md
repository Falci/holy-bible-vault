---
type: chapter
book: 1 Peter 
book_id: 60 
chapter: 2
verses: 25
---
# 1 Peter 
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
## Chapter 2
Putting away therefore all wickedness, all deceit, hypocrisies, envies, and all evil speaking, ^1

as newborn babies, long for the pure milk of the Word, that you may grow thereby, ^2

if indeed you have tasted that the [[people/YHVH|Lord]] is gracious: ^3

coming to him, a living stone, rejected indeed by men, but chosen by [[people/YHVH|God]], precious. ^4

You also, as living stones, are built up as a spiritual house, to be a holy priesthood, to offer up spiritual sacrifices, acceptable to [[people/YHVH|God]] through [[people/YHVH|Jesus Christ]]. ^5

Because it is contained in Scripture, "Behold, I lay in Zion a chief cornerstone, chosen, and precious: He who believes in him will not be disappointed."{Isaiah 28:16} ^6

For you who believe therefore is the honor, but for those who are disobedient, "The stone which the builders rejected, has become the chief cornerstone,"{Psalm 118:22} ^7

and, "a stone of stumbling, and a rock of offense."{Isaiah 8:14} For they stumble at the word, being disobedient, to which also they were appointed. ^8

But you are a chosen race, a royal priesthood, a holy nation, a people for God's own possession, that you may proclaim the excellence of him who called you out of darkness into his marvelous light: ^9

who in time past were no people, but now are [[people/YHVH|God]]'s people, who had not obtained mercy, but now have obtained mercy. ^10

Beloved, I beg you as foreigners and pilgrims, to abstain from fleshly lusts, which war against the soul; ^11

having good behavior among the nations, so in that of which they speak against you as evil-doers, they may by your good works, which they see, glorify [[people/YHVH|God]] in the day of visitation. ^12

Therefore subject yourselves to every ordinance of man for the [[people/YHVH|Lord]]'s sake:  whether to the king, as supreme; ^13

or to governors, as sent by him for vengeance on evil-doers and for praise to those who do well. ^14

For this is the will of [[people/YHVH|God]], that by well-doing you should put to silence the ignorance of foolish men: ^15

as free, and not using your freedom for a cloak of wickedness, but as bondservants of [[people/YHVH|God]]. ^16

Honor all men.  Love the brotherhood.  Fear [[people/YHVH|God]]. Honor the king. ^17

Servants, be in subjection to your masters with all fear; not only to the good and gentle, but also to the wicked. ^18

For it is commendable if someone endures pain, suffering unjustly, because of conscience toward [[people/YHVH|God]]. ^19

For what glory is it if, when you sin, you patiently endure beating? But if, when you do well, you patiently endure suffering, this is commendable with [[people/YHVH|God]]. ^20

For to this you were called, because [[people/YHVH|Christ]] also suffered for us, leaving you{TR reads "us" instead of "you"} an example, that you should follow his steps, ^21

who did not sin, "neither was deceit found in his mouth."{Isaiah 53:9} ^22

Who, when he was cursed, didn't curse back.  When he suffered, didn't threaten, but committed himself to him who judges righteously; ^23

who his own self bore our sins in his body on the tree, that we, having died to sins, might live to righteousness; by whose stripes you were healed. ^24

For you were going astray like sheep; but now have returned to the [[people/YHVH|Shepherd]] and Overseer{"Overseer" is from the Greek episkopon, which can mean overseer, curator, guardian, or superintendent.} of your souls. ^25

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