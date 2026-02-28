---
type: chapter
book: 2 Timothy 
book_id: 55 
chapter: 1
verses: 18
---
# 2 Timothy 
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
[[people/Saul_2|Paul]], an apostle of Jesus Christ through the will of [[people/YHVH|God]], according to the promise of the life which is in [[people/YHVH|Christ Jesus]], ^1

to [[people/Timothy|Timothy]], my beloved child:  Grace, mercy, and peace, from God the Father and [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]]. ^2

I thank [[people/YHVH|God]], whom I serve as my forefathers did, with a pure conscience.  How unceasing is my memory of you in my petitions, night and day ^3

longing to see you, remembering your tears, that I may be filled with joy; ^4

having been reminded of the unfeigned faith that is in you; which lived first in your grandmother [[people/Lois|Lois]], and your mother Eunice, and, I am persuaded, in you also. ^5

For this cause, I remind you that you should stir up the gift of God which is in you through the laying on of my hands. ^6

For [[people/YHVH|God]] didn't give us a spirit of fear, but of power, love, and self-control. ^7

Therefore don't be ashamed of the testimony of our [[people/YHVH|Lord]], nor of me his prisoner; but endure hardship for the Good News according to the power of [[people/YHVH|God]], ^8

who saved us and called us with a holy calling, not according to our works, but according to his own purpose and grace, which was given to us in [[people/YHVH|Christ Jesus]] before times eternal, ^9

but has now been revealed by the appearing of our [[people/YHVH|Savior]], [[people/YHVH|Christ Jesus]], who abolished death, and brought life and immortality to light through the Good News. ^10

For this, I was appointed as a preacher, an apostle, and a teacher of the Gentiles. ^11

For this cause I also suffer these things.  Yet I am not ashamed, for I know him whom I have believed, and I am persuaded that he is able to guard that which I have committed to him against that day. ^12

Hold the pattern of sound words which you have heard from me, in faith and love which is in [[people/YHVH|Christ Jesus]]. ^13

That good thing which was committed to you, guard through the Holy Spirit who dwells in us. ^14

This you know, that all who are in Asia turned away from me; of whom are [[people/Phygelus|Phygelus]] and [[people/Hermogenes|Hermogenes]]. ^15

May the [[people/YHVH|Lord]] grant mercy to the house of [[people/Onesiphorus|Onesiphorus]], for he often refreshed me, and was not ashamed of my chain, ^16

but when he was in Rome, he sought me diligently, and found me ^17

(the [[people/YHVH|Lord]] grant to him to find the Lord's mercy in that day); and in how many things he served at Ephesus, you know very well. ^18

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