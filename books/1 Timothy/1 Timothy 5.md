---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 5
verses: 25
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
## Chapter 5
Don't rebuke an older man, but exhort him as a father; the younger men as brothers; ^1

the elder women as mothers; the younger as sisters, in all purity. ^2

Honor widows who are widows indeed. ^3

But if any widow has children or grandchildren, let them learn first to show piety towards their own family, and to repay their parents, for this is{TR adds "good and"} acceptable in the sight of [[people/YHVH|God]]. ^4

Now she who is a widow indeed, and desolate, has her hope set on [[people/YHVH|God]], and continues in petitions and prayers night and day. ^5

But she who gives herself to pleasure is dead while she lives. ^6

Also command these things, that they may be without reproach. ^7

But if anyone doesn't provide for his own, and especially his own household, he has denied the faith, and is worse than an unbeliever. ^8

Let no one be enrolled as a widow under sixty years old, having been the wife of one man, ^9

being approved by good works, if she has brought up children, if she has been hospitable to strangers, if she has washed the saints' feet, if she has relieved the afflicted, and if she has diligently followed every good work. ^10

But refuse younger widows, for when they have grown wanton against [[people/YHVH|Christ]], they desire to marry; ^11

having condemnation, because they have rejected their first pledge. ^12

Besides, they also learn to be idle, going about from house to house. Not only idle, but also gossips and busybodies, saying things which they ought not. ^13

I desire therefore that the younger widows marry, bear children, rule the household, and give no occasion to the adversary for reviling. ^14

For already some have turned aside after [[people/Satan|Satan]]. ^15

If any man or woman who believes has widows, let them relieve them, and don't let the assembly be burdened; that it might relieve those who are widows indeed. ^16

Let the elders who rule well be counted worthy of double honor, especially those who labor in the word and in teaching. ^17

For the Scripture says, "You shall not muzzle the ox when it treads out the grain."{Deuteronomy 25:4} And, "The laborer is worthy of his wages."{Luke 10:7; Leviticus 19:13} ^18

Don't receive an accusation against an elder, except at the word of two or three witnesses. ^19

Those who sin, reprove in the sight of all, that the rest also may be in fear. ^20

I charge you in the sight of [[people/YHVH|God]], and [[people/YHVH|Christ Jesus]], and the chosen angels, that you observe these things without prejudice, doing nothing by partiality. ^21

Lay hands hastily on no one, neither be a participant in other men's sins.  Keep yourself pure. ^22

Be no longer a drinker of water only, but use a little wine for your stomach's sake and your frequent infirmities. ^23

Some men's sins are evident, preceding them to judgment, and some also follow later. ^24

In the same way also there are good works that are obvious, and those that are otherwise can't be hidden. ^25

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