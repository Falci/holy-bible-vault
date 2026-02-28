---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 1
verses: 20
---
# 1 Timothy 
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
[[people/Saul_2|Paul]], an apostle of [[people/YHVH|Christ Jesus]] according to the commandment of [[people/YHVH|God our Savior]], and Christ Jesus our hope; ^1

to [[people/Timothy|Timothy]], my true child in faith:  Grace, mercy, and peace, from [[people/YHVH_2|God our Father]] and [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]]. ^2

As I urged you when I was going into Macedonia, stay at Ephesus that you might charge certain men not to teach a different doctrine, ^3

neither to pay attention to myths and endless genealogies, which cause disputes, rather than [[people/YHVH|God]]'s stewardship, which is in faith-- ^4

but the end of the charge is love, out of a pure heart and a good conscience and unfeigned faith; ^5

from which things some, having missed the mark, have turned aside to vain talking; ^6

desiring to be teachers of the law, though they understand neither what they say, nor about what they strongly affirm. ^7

But we know that the law is good, if a man uses it lawfully, ^8

as knowing this, that law is not made for a righteous man, but for the lawless and insubordinate, for the ungodly and sinners, for the unholy and profane, for murderers of fathers and murderers of mothers, for manslayers, ^9

for the sexually immoral, for homosexuals, for slave-traders, for liars, for perjurers, and for any other thing contrary to the sound doctrine; ^10

according to the Good News of the glory of the blessed [[people/YHVH|God]], which was committed to my trust. ^11

And I thank him who enabled me, [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]], because he counted me faithful, appointing me to service; ^12

although I was before a blasphemer, a persecutor, and insolent. However, I obtained mercy, because I did it ignorantly in unbelief. ^13

The grace of our [[people/YHVH|Lord]] abounded exceedingly with faith and love which is in [[people/YHVH|Christ Jesus]]. ^14

The saying is faithful and worthy of all acceptance, that [[people/YHVH|Christ Jesus]] came into the world to save sinners; of whom I am chief. ^15

However, for this cause I obtained mercy, that in me first, [[people/YHVH|Jesus Christ]] might display all his patience, for an example of those who were going to believe in him for eternal life. ^16

Now to the [[people/YHVH|King]] eternal, immortal, invisible, to [[people/YHVH|God]] who alone is wise, be honor and glory forever and ever.  Amen. ^17

This charge I commit to you, my child [[people/Timothy|Timothy]], according to the prophecies which led the way to you, that by them you may wage the good warfare; ^18

holding faith and a good conscience; which some having thrust away made a shipwreck concerning the faith; ^19

of whom is [[people/Hymenaeus|Hymenaeus]] and [[people/Alexander_4|Alexander]]; whom I delivered to [[people/Satan|Satan]], that they might be taught not to blaspheme. ^20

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