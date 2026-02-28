---
type: chapter
book: 2 Timothy 
book_id: 55 
chapter: 4
verses: 22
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
## Chapter 4
I charge you therefore before [[people/YHVH|God]] and the Lord Jesus Christ, who will judge the living and the dead at his appearing and his Kingdom: ^1

preach the word; be urgent in season and out of season; reprove, rebuke, and exhort, with all patience and teaching. ^2

For the time will come when they will not listen to the sound doctrine, but, having itching ears, will heap up for themselves teachers after their own lusts; ^3

and will turn away their ears from the truth, and turn aside to fables. ^4

But you be sober in all things, suffer hardship, do the work of an evangelist, and fulfill your ministry. ^5

For I am already being offered, and the time of my departure has come. ^6

I have fought the good fight.  I have finished the course. I have kept the faith. ^7

From now on, there is stored up for me the crown of righteousness, which the [[people/YHVH|Lord]], the righteous judge, will give to me on that day; and not to me only, but also to all those who have loved his appearing. ^8

Be diligent to come to me soon, ^9

for [[people/Demas|Demas]] left me, having loved this present world, and went to Thessalonica; [[people/Crescens|Crescens]] to Galatia, and [[people/Titus|Titus]] to Dalmatia. ^10

Only [[people/Luke|Luke]] is with me.  Take [[people/John_5|Mark]], and bring him with you, for he is useful to me for service. ^11

But I sent [[people/Tychicus|Tychicus]] to Ephesus. ^12

Bring the cloak that I left at Troas with Carpus when you come, and the books, especially the parchments. ^13

[[people/Alexander_4|Alexander]], the coppersmith, did much evil to me. The [[people/YHVH|Lord]] will repay him according to his works, ^14

of whom you also must beware; for he greatly opposed our words. ^15

At my first defense, no one came to help me, but all left me. May it not be held against them. ^16

But the [[people/YHVH|Lord]] stood by me, and strengthened me, that through me the message might be fully proclaimed, and that all the Gentiles might hear; and I was delivered out of the mouth of the lion. ^17

And the [[people/YHVH|Lord]] will deliver me from every evil work, and will preserve me for his heavenly Kingdom; to whom be the glory forever and ever.  Amen. ^18

Greet [[people/Priscilla|Prisca]] and [[people/Aquila|Aquila]], and the house of [[people/Onesiphorus|Onesiphorus]]. ^19

[[people/Erastus_2|Erastus]] remained at Corinth, but I left [[people/Trophimus|Trophimus]] at Miletus sick. ^20

Be diligent to come before winter.  [[people/Eubulus|Eubulus]] salutes you, as do [[people/Pudens|Pudens]], [[people/Linus|Linus]], [[people/Claudia|Claudia]], and all the brothers. ^21

The [[people/YHVH|Lord]] Jesus Christ be with your spirit.  Grace be with you.  Amen. ^22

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