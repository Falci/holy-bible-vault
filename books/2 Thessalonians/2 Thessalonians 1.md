---
type: chapter
book: 2 Thessalonians 
book_id: 53 
chapter: 1
verses: 12
---
# 2 Thessalonians 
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
[[people/Saul_2|Paul]], [[people/Silas|Silvanus]], and [[people/Timothy|Timothy]], to the assembly of the Thessalonians in [[people/YHVH_2|God our Father]], and the [[people/YHVH|Lord Jesus Christ]]: ^1

Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^2

We are bound to always give thanks to [[people/YHVH|God]] for you, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} even as it is appropriate, because your faith grows exceedingly, and the love of each and every one of you towards one another abounds; ^3

so that we ourselves boast about you in the assemblies of [[people/YHVH|God]] for your patience and faith in all your persecutions and in the afflictions which you endure. ^4

This is an obvious sign of the righteous judgment of [[people/YHVH|God]], to the end that you may be counted worthy of the Kingdom of God, for which you also suffer. ^5

Since it is a righteous thing with [[people/YHVH|God]] to repay affliction to those who afflict you, ^6

and to give relief to you who are afflicted with us, when the [[people/YHVH|Lord Jesus]] is revealed from heaven with his mighty angels in flaming fire, ^7

giving vengeance to those who don't know [[people/YHVH|God]], and to those who don't obey the Good News of our [[people/YHVH|Lord Jesus]], ^8

who will pay the penalty:  eternal destruction from the face of the [[people/YHVH|Lord]] and from the glory of his might, ^9

when he comes to be glorified in his saints, and to be admired among all those who have believed (because our testimony to you was believed) in that day. ^10

To this end we also pray always for you, that our [[people/YHVH|God]] may count you worthy of your calling, and fulfill every desire of goodness and work of faith, with power; ^11

that the name of our [[people/YHVH|Lord Jesus]]{TR adds "Christ"} may be glorified in you, and you in him, according to the grace of our [[people/YHVH|God]] and the [[people/YHVH|Lord Jesus Christ]]. ^12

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