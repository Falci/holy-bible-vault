---
type: chapter
book: 2 Timothy 
book_id: 55 
chapter: 3
verses: 17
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
## Chapter 3
But know this, that in the last days, grievous times will come. ^1

For men will be lovers of self, lovers of money, boastful, arrogant, blasphemers, disobedient to parents, unthankful, unholy, ^2

without natural affection, unforgiving, slanderers, without self-control, fierce, no lovers of good, ^3

traitors, headstrong, conceited, lovers of pleasure rather than lovers of [[people/YHVH|God]]; ^4

holding a form of godliness, but having denied the power thereof. Turn away from these, also. ^5

For of these are those who creep into houses, and take captive gullible women loaded down with sins, led away by various lusts, ^6

always learning, and never able to come to the knowledge of the truth. ^7

Even as [[people/Jannes|Jannes]] and [[people/Jambres|Jambres]] opposed [[people/Moses|Moses]], so do these also oppose the truth; men corrupted in mind, reprobate concerning the faith. ^8

But they will proceed no further.  For their folly will be evident to all men, as theirs also came to be. ^9

But you did follow my teaching, conduct, purpose, faith, patience, love, steadfastness, ^10

persecutions, and sufferings:  those things that happened to me at Antioch, Iconium, and Lystra.  I endured those persecutions. Out of them all the [[people/YHVH|Lord]] delivered me. ^11

Yes, and all who desire to live godly in [[people/YHVH|Christ Jesus]] will suffer persecution. ^12

But evil men and impostors will grow worse and worse, deceiving and being deceived. ^13

But you remain in the things which you have learned and have been assured of, knowing from whom you have learned them. ^14

From infancy, you have known the sacred writings which are able to make you wise for salvation through faith, which is in [[people/YHVH|Christ Jesus]]. ^15

Every writing inspired by [[people/YHVH|God]]{literally, God-breathed} is profitable for teaching, for reproof, for correction, and for instruction which is in righteousness, ^16

that the [[people/Timothy|man of God]] may be complete, thoroughly equipped for every good work. ^17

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