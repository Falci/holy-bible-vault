---
type: chapter
book: Colossians 
book_id: 51 
chapter: 4
verses: 18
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
## Chapter 4
Masters, give to your servants that which is just and equal, knowing that you also have a [[people/YHVH|Master]] in heaven. ^1

Continue steadfastly in prayer, watching therein with thanksgiving; ^2

praying together for us also, that [[people/YHVH|God]] may open to us a door for the word, to speak the mystery of [[people/YHVH|Christ]], for which I am also in bonds; ^3

that I may reveal it as I ought to speak. ^4

Walk in wisdom toward those who are outside, redeeming the time. ^5

Let your speech always be with grace, seasoned with salt, that you may know how you ought to answer each one. ^6

All my affairs will be made known to you by [[people/Tychicus|Tychicus]], the beloved brother, faithful servant, and fellow bondservant in the [[people/YHVH|Lord]]. ^7

I am sending him to you for this very purpose, that he may know your circumstances and comfort your hearts, ^8

together with [[people/Onesimus|Onesimus]], the faithful and beloved brother, who is one of you.  They will make known to you everything that is going on here. ^9

[[people/Aristarchus|Aristarchus]], my fellow prisoner greets you, and [[people/John_5|Mark]], the cousin of [[people/Joseph_12|Barnabas]] (concerning whom you received commandments, "if he comes to you, receive him"), ^10

and [[people/Jesus|Jesus]] who is called [[people/Jesus|Justus]], who are of the circumcision. These are my only fellow workers for the Kingdom of [[people/YHVH|God]], men who have been a comfort to me. ^11

[[people/Epaphroditus|Epaphras]], who is one of you, a servant of Christ, salutes you, always striving for you in his prayers, that you may stand perfect and complete in all the will of [[people/YHVH|God]]. ^12

For I testify about him, that he has great zeal for you, and for those in Laodicea, and for those in Hierapolis. ^13

[[people/Luke|Luke]], the beloved physician, and [[people/Demas|Demas]] greet you. ^14

Greet the brothers who are in Laodicea, and Nymphas, and the assembly that is in his house. ^15

When this letter has been read among you, cause it to be read also in the assembly of the Laodiceans; and that you also read the letter from Laodicea. ^16

Tell [[people/Archippus|Archippus]], "Take heed to the ministry which you have received in the [[people/YHVH|Lord]], that you fulfill it." ^17

The salutation of me, [[people/Saul_2|Paul]], with my own hand:  remember my bonds. Grace be with you.  Amen. ^18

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