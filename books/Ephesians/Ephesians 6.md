---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 6
verses: 24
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
## Chapter 6
Children, obey your parents in the [[people/YHVH|Lord]], for this is right. ^1

"Honor your father and mother," which is the first commandment with a promise: ^2

"that it may be well with you, and you may live long on the earth."{Deuteronomy 5:16} ^3

You fathers, don't provoke your children to wrath, but nurture them in the discipline and instruction of the [[people/YHVH|Lord]]. ^4

Servants, be obedient to those who according to the flesh are your masters, with fear and trembling, in singleness of your heart, as to [[people/YHVH|Christ]]; ^5

not in the way of service only when eyes are on you, as men pleasers; but as servants of [[people/YHVH|Christ]], doing the will of [[people/YHVH|God]] from the heart; ^6

with good will doing service, as to the [[people/YHVH|Lord]], and not to men; ^7

knowing that whatever good thing each one does, he will receive the same again from the [[people/YHVH|Lord]], whether he is bound or free. ^8

You masters, do the same things to them, and give up threatening, knowing that he who is both their [[people/YHVH|Master]] and yours is in heaven, and there is no partiality with him. ^9

Finally, be strong in the [[people/YHVH|Lord]], and in the strength of his might. ^10

Put on the whole armor of [[people/YHVH|God]], that you may be able to stand against the wiles of [[people/Satan|the devil]]. ^11

For our wrestling is not against flesh and blood, but against the principalities, against the powers, against the world's rulers of the darkness of this age, and against the spiritual forces of wickedness in the heavenly places. ^12

Therefore, put on the whole armor of [[people/YHVH|God]], that you may be able to withstand in the evil day, and, having done all, to stand. ^13

Stand therefore, having the utility belt of truth buckled around your waist, and having put on the breastplate of righteousness, ^14

and having fitted your feet with the preparation of the Good News of peace; ^15

above all, taking up the shield of faith, with which you will be able to quench all the fiery darts of the evil one. ^16

And take the helmet of salvation, and the sword of the Spirit, which is the spoken word of [[people/YHVH|God]]; ^17

with all prayer and requests, praying at all times in the Spirit, and being watchful to this end in all perseverance and requests for all the saints: ^18

on my behalf, that utterance may be given to me in opening my mouth, to make known with boldness the mystery of the Good News, ^19

for which I am an ambassador in chains; that in it I may speak boldly, as I ought to speak. ^20

But that you also may know my affairs, how I am doing, [[people/Tychicus|Tychicus]], the beloved brother and faithful servant in the [[people/YHVH|Lord]], will make known to you all things; ^21

whom I have sent to you for this very purpose, that you may know our state, and that he may comfort your hearts. ^22

Peace be to the brothers, and love with faith, from God the Father and the [[people/YHVH|Lord Jesus Christ]]. ^23

Grace be with all those who love our [[people/YHVH|Lord Jesus Christ]] with incorruptible love.  Amen. ^24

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