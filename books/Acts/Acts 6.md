---
type: chapter
book: Acts 
book_id: 44 
chapter: 6
verses: 15
---
# Acts 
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
Now in those days, when the number of the disciples was multiplying, a complaint arose from the Hellenists{The Hellenists used Greek language and culture, even though they were also of Hebrew descent.} against the Hebrews, because their widows were neglected in the daily service. ^1

The twelve summoned the multitude of the disciples and said, "It is not appropriate for us to forsake the word of [[people/YHVH|God]] and serve tables. ^2

Therefore select from among you, brothers, seven men of good report, full of the Holy Spirit and of wisdom, whom we may appoint over this business. ^3

But we will continue steadfastly in prayer and in the ministry of the word." ^4

These words pleased the whole multitude. They chose [[people/Stephen|Stephen]], a man full of faith and of the Holy Spirit, [[people/Philip_3|Philip]], [[people/Prochorus|Prochorus]], [[people/Nicanor|Nicanor]], [[people/Timon|Timon]], [[people/Parmenas|Parmenas]], and Nicolaus, a proselyte of Antioch; ^5

whom they set before the apostles.  When they had prayed, they laid their hands on them. ^6

The word of [[people/YHVH|God]] increased and the number of the disciples multiplied in Jerusalem exceedingly.  A great company of the priests were obedient to the faith. ^7

[[people/Stephen|Stephen]], full of faith and power, performed great wonders and signs among the people. ^8

But some of those who were of the synagogue called "The Libertines," and of the Cyrenians, of the Alexandrians, and of those of Cilicia and Asia arose, disputing with [[people/Stephen|Stephen]]. ^9

They weren't able to withstand the wisdom and the Spirit by which he spoke. ^10

Then they secretly induced men to say, "We have heard him speak blasphemous words against [[people/Moses|Moses]] and [[people/YHVH|God]]." ^11

They stirred up the people, the elders, and the scribes, and came against him and seized him, and brought him in to the council, ^12

and set up false witnesses who said, "This man never stops speaking blasphemous words against this holy place and the law. ^13

For we have heard him say that this [[people/YHVH|Jesus]] of Nazareth will destroy this place, and will change the customs which [[people/Moses|Moses]] delivered to us." ^14

All who sat in the council, fastening their eyes on him, saw his face like it was the face of an angel. ^15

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