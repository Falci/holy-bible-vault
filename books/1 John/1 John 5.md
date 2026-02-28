---
type: chapter
book: 1 John 
book_id: 62 
chapter: 5
verses: 21
---
# 1 John 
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
Whoever believes that [[people/YHVH|Jesus]] is the [[people/YHVH|Christ]] is born of [[people/YHVH_2|God]]. Whoever loves the father also loves the child who is born of him. ^1

By this we know that we love the children of [[people/YHVH_2|God]], when we love God and keep his commandments. ^2

For this is the love of [[people/YHVH|God]], that we keep his commandments. His commandments are not grievous. ^3

For whatever is born of [[people/YHVH|God]] overcomes the world. This is the victory that has overcome the world:  your faith. ^4

Who is he who overcomes the world, but he who believes that [[people/YHVH|Jesus]] is the [[people/YHVH|Son of God]]? ^5

This is he who came by water and blood, [[people/YHVH|Jesus Christ]]; not with the water only, but with the water and the blood. It is the Spirit who testifies, because the Spirit is the truth. ^6

For there are three who testify{Only a few recent manuscripts add "in heaven:  the Father, the Word, and the Holy Spirit; and these three are one.  And there are three that testify on earth"}: ^7

the Spirit, the water, and the blood; and the three agree as one. ^8

If we receive the witness of men, the witness of [[people/YHVH_2|God]] is greater; for this is God's testimony which he has testified concerning his [[people/YHVH|Son]]. ^9

He who believes in the [[people/YHVH|Son]] of [[people/YHVH_2|God]] has the testimony in himself. He who doesn't believe God has made him a liar, because he has not believed in the testimony that God has given concerning his Son. ^10

The testimony is this, that [[people/YHVH_2|God]] gave to us eternal life, and this life is in his [[people/YHVH|Son]]. ^11

He who has the [[people/YHVH|Son]] has the life.  He who doesn't have God's Son doesn't have the life. ^12

These things I have written to you who believe in the name of the [[people/YHVH|Son of God]], that you may know that you have eternal life, and that you may continue to believe in the name of the Son of God. ^13

This is the boldness which we have toward him, that, if we ask anything according to his will, he listens to us. ^14

And if we know that he listens to us, whatever we ask, we know that we have the petitions which we have asked of him. ^15

If anyone sees his brother sinning a sin not leading to death, he shall ask, and God will give him life for those who sin not leading to death.  There is a sin leading to death. I don't say that he should make a request concerning this. ^16

All unrighteousness is sin, and there is a sin not leading to death. ^17

We know that whoever is born of [[people/YHVH_2|God]] doesn't sin, but he who was born of God keeps himself, and the evil one doesn't touch him. ^18

We know that we are of [[people/YHVH|God]], and the whole world lies in the power of the evil one. ^19

We know that the [[people/YHVH|Son]] of [[people/YHVH_2|God]] has come, and has given us an understanding, that we know him who is true, and we are in him who is true, in his Son [[people/YHVH|Jesus Christ]]. This is the true God, and eternal life. ^20

Little children, keep yourselves from idols. ^21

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