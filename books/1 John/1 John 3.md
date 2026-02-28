---
type: chapter
book: 1 John 
book_id: 62 
chapter: 3
verses: 24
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
## Chapter 3
Behold, how great a love the [[people/YHVH_2|Father]] has bestowed on us, that we should be called children of [[people/YHVH|God]]!  For this cause the world doesn't know us, because it didn't know him. ^1

Beloved, now we are children of [[people/YHVH|God]], and it is not yet revealed what we will be.  But we know that, when he is revealed, we will be like him; for we will see him just as he is. ^2

Everyone who has this hope set on him purifies himself, even as he is pure. ^3

Everyone who sins also commits lawlessness.  Sin is lawlessness. ^4

You know that he was revealed to take away our sins, and in him is no sin. ^5

Whoever remains in him doesn't sin.  Whoever sins hasn't seen him, neither knows him. ^6

Little children, let no one lead you astray.  He who does righteousness is righteous, even as he is righteous. ^7

He who sins is of [[people/Satan|the devil]], for the devil has been sinning from the beginning.  To this end the [[people/YHVH|Son of God]] was revealed, that he might destroy the works of the devil. ^8

Whoever is born of [[people/YHVH|God]] doesn't commit sin, because his seed remains in him; and he can't sin, because he is born of God. ^9

In this the children of [[people/YHVH|God]] are revealed, and the children of the devil.  Whoever doesn't do righteousness is not of God, neither is he who doesn't love his brother. ^10

For this is the message which you heard from the beginning, that we should love one another; ^11

unlike [[people/Cain|Cain]], who was of the evil one, and killed his brother. Why did he kill him?  Because his works were evil, and his brother's righteous. ^12

Don't be surprised, my brothers, if the world hates you. ^13

We know that we have passed out of death into life, because we love the brothers.  He who doesn't love his brother remains in death. ^14

Whoever hates his brother is a murderer, and you know that no murderer has eternal life remaining in him. ^15

By this we know love, because he laid down his life for us. And we ought to lay down our lives for the brothers. ^16

But whoever has the world's goods, and sees his brother in need, and closes his heart of compassion against him, how does the love of [[people/YHVH|God]] remain in him? ^17

My little children, let's not love in word only, neither with the tongue only, but in deed and truth. ^18

And by this we know that we are of the truth, and persuade our hearts before him, ^19

because if our heart condemns us, [[people/YHVH|God]] is greater than our heart, and knows all things. ^20

Beloved, if our hearts don't condemn us, we have boldness toward God; ^21

and whatever we ask, we receive from him, because we keep his commandments and do the things that are pleasing in his sight. ^22

This is his commandment, that we should believe in the name of his [[people/YHVH|Son]], [[people/YHVH|Jesus Christ]], and love one another, even as he commanded. ^23

He who keeps his commandments remains in him, and he in him. By this we know that he remains in us, by the Spirit which he gave us. ^24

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