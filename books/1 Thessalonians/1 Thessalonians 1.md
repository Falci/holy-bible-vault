---
type: chapter
book: 1 Thessalonians 
book_id: 52 
chapter: 1
verses: 10
---
# 1 Thessalonians 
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
[[people/Saul_2|Paul]], [[people/Silas|Silvanus]], and [[people/Timothy|Timothy]], to the assembly of the Thessalonians in God the Father and the [[people/YHVH|Lord Jesus Christ]]:  Grace to you and peace from [[people/YHVH_2|God our Father]] and the Lord Jesus Christ. ^1

We always give thanks to [[people/YHVH|God]] for all of you, mentioning you in our prayers, ^2

remembering without ceasing your work of faith and labor of love and patience of hope in our [[people/YHVH|Lord Jesus Christ]], before our [[people/YHVH_2|God]] and [[people/YHVH_2|Father]]. ^3

We know, brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} loved by [[people/YHVH|God]], that you are chosen, ^4

and that our Good News came to you not in word only, but also in power, and in the Holy Spirit, and with much assurance. You know what kind of men we showed ourselves to be among you for your sake. ^5

You became imitators of us, and of the [[people/YHVH|Lord]], having received the word in much affliction, with joy of the Holy Spirit, ^6

so that you became an example to all who believe in Macedonia and in Achaia. ^7

For from you the word of the [[people/YHVH|Lord]] has been declared, not only in Macedonia and Achaia, but also in every place your faith toward God has gone out; so that we need not to say anything. ^8

For they themselves report concerning us what kind of a reception we had from you; and how you turned to [[people/YHVH|God]] from idols, to serve a living and true God, ^9

and to wait for his [[people/YHVH|Son]] from heaven, whom he raised from the dead--[[people/YHVH|Jesus]], who delivers us from the wrath to come. ^10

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