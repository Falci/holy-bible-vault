---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 13
verses: 14
---
# 2 Corinthians 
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
## Chapter 13
This is the third time I am coming to you.  "At the mouth of two or three witnesses shall every word established."{Deuteronomy 19:15} ^1

I have said beforehand, and I do say beforehand, as when I was present the second time, so now, being absent, I write to those who have sinned before now, and to all the rest, that, if I come again, I will not spare; ^2

seeing that you seek a proof of [[people/YHVH|Christ]] who speaks in me; who toward you is not weak, but is powerful in you. ^3

For he was crucified through weakness, yet he lives through the power of [[people/YHVH|God]].  For we also are weak in him, but we will live with him through the power of God toward you. ^4

Test your own selves, whether you are in the faith. Test your own selves.  Or don't you know as to your own selves, that [[people/YHVH|Jesus Christ]] is in you?--unless indeed you are disqualified. ^5

But I hope that you will know that we aren't disqualified. ^6

Now I pray to [[people/YHVH|God]] that you do no evil; not that we may appear approved, but that you may do that which is honorable, though we are as reprobate. ^7

For we can do nothing against the truth, but for the truth. ^8

For we rejoice when we are weak and you are strong. And this we also pray for, even your perfecting. ^9

For this cause I write these things while absent, that I may not deal sharply when present, according to the authority which the [[people/YHVH|Lord]] gave me for building up, and not for tearing down. ^10

Finally, brothers, rejoice.  Be perfected, be comforted, be of the same mind, live in peace, and the [[people/YHVH|God]] of love and peace will be with you. ^11

Greet one another with a holy kiss. ^12

All the saints greet you. ^13

The grace of the [[people/YHVH|Lord Jesus Christ]], the love of [[people/YHVH|God]], and the communion of the Holy Spirit, be with you all.  Amen. ^14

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