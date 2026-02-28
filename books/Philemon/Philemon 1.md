---
type: chapter
book: Philemon 
book_id: 57 
chapter: 1
verses: 25
---
# Philemon 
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
[[people/Saul_2|Paul]], a prisoner of [[people/YHVH|Christ Jesus]], and [[people/Timothy|Timothy]] our brother, to [[people/Philemon|Philemon]], our beloved fellow worker, ^1

to the beloved [[people/Apphia|Apphia]], to [[people/Archippus|Archippus]], our fellow soldier, and to the assembly in your house: ^2

Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^3

I thank my [[people/YHVH|God]] always, making mention of you in my prayers, ^4

hearing of your love, and of the faith which you have toward the [[people/YHVH|Lord Jesus]], and toward all the saints; ^5

that the fellowship of your faith may become effective, in the knowledge of every good thing which is in us in [[people/YHVH|Christ]] Jesus. ^6

For we have much joy and comfort in your love, because the hearts of the saints have been refreshed through you, brother. ^7

Therefore, though I have all boldness in [[people/YHVH|Christ]] to command you that which is appropriate, ^8

yet for love's sake I rather beg, being such a one as [[people/Saul_2|Paul]], the aged, but also a prisoner of Jesus Christ. ^9

I beg you for my child, whom I have become the father of in my chains, [[people/Onesimus|Onesimus]],{Onesimus means "useful."} ^10

who once was useless to you, but now is useful to you and to me. ^11

I am sending him back.  Therefore receive him, that is, my own heart, ^12

whom I desired to keep with me, that on your behalf he might serve me in my chains for the Good News. ^13

But I was willing to do nothing without your consent, that your goodness would not be as of necessity, but of free will. ^14

For perhaps he was therefore separated from you for a while, that you would have him forever, ^15

no longer as a slave, but more than a slave, a beloved brother, especially to me, but how much rather to you, both in the flesh and in the [[people/YHVH|Lord]]. ^16

If then you count me a partner, receive him as you would receive me. ^17

But if he has wronged you at all, or owes you anything, put that to my account. ^18

I, [[people/Saul_2|Paul]], write this with my own hand:  I will repay it (not to mention to you that you owe to me even your own self besides). ^19

Yes, brother, let me have joy from you in the [[people/YHVH|Lord]]. Refresh my heart in the Lord. ^20

Having confidence in your obedience, I write to you, knowing that you will do even beyond what I say. ^21

Also, prepare a guest room for me, for I hope that through your prayers I will be restored to you. ^22

[[people/Epaphroditus|Epaphras]], my fellow prisoner in [[people/YHVH|Christ Jesus]], greets you, ^23

as do [[people/John_5|Mark]], [[people/Aristarchus|Aristarchus]], [[people/Demas|Demas]], and [[people/Luke|Luke]], my fellow workers. ^24

The grace of our [[people/YHVH|Lord Jesus Christ]] be with your spirit.  Amen. ^25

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