---
type: chapter
book: Titus 
book_id: 56 
chapter: 1
verses: 16
---
# Titus 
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
[[people/Saul_2|Paul]], a servant of [[people/YHVH|God]], and an apostle of [[people/YHVH|Jesus Christ]], according to the faith of God's chosen ones, and the knowledge of the truth which is according to godliness, ^1

in hope of eternal life, which [[people/YHVH|God]], who can't lie, promised before time began; ^2

but in his own time revealed his word in the message with which I was entrusted according to the commandment of [[people/YHVH|God our Savior]]; ^3

to [[people/Titus|Titus]], my true child according to a common faith: Grace, mercy, and peace from God the Father and the Lord Jesus Christ our [[people/YHVH|Savior]]. ^4

I left you in Crete for this reason, that you would set in order the things that were lacking, and appoint elders in every city, as I directed you; ^5

if anyone is blameless, the husband of one wife, having children who believe, who are not accused of loose or unruly behavior. ^6

For the overseer must be blameless, as [[people/YHVH|God]]'s steward; not self-pleasing, not easily angered, not given to wine, not violent, not greedy for dishonest gain; ^7

but given to hospitality, as a lover of good, sober minded, fair, holy, self-controlled; ^8

holding to the faithful word which is according to the teaching, that he may be able to exhort in the sound doctrine, and to convict those who contradict him. ^9

For there are also many unruly men, vain talkers and deceivers, especially those of the circumcision, ^10

whose mouths must be stopped; men who overthrow whole houses, teaching things which they ought not, for dishonest gain's sake. ^11

One of them, a prophet of their own, said, "Cretans are always liars, evil beasts, and idle gluttons." ^12

This testimony is true.  For this cause, reprove them sharply, that they may be sound in the faith, ^13

not paying attention to Jewish fables and commandments of men who turn away from the truth. ^14

To the pure, all things are pure; but to those who are defiled and unbelieving, nothing is pure; but both their mind and their conscience are defiled. ^15

They profess that they know [[people/YHVH|God]], but by their works they deny him, being abominable, disobedient, and unfit for any good work. ^16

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