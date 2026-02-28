---
type: chapter
book: Romans 
book_id: 45 
chapter: 6
verses: 23
---
# Romans 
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
What shall we say then?  Shall we continue in sin, that grace may abound? ^1

May it never be!  We who died to sin, how could we live in it any longer? ^2

Or don't you know that all we who were baptized into [[people/YHVH|Christ Jesus]] were baptized into his death? ^3

We were buried therefore with him through baptism to death, that just like [[people/YHVH|Christ]] was raised from the dead through the glory of the Father, so we also might walk in newness of life. ^4

For if we have become united with him in the likeness of his death, we will also be part of his resurrection; ^5

knowing this, that our old man was crucified with him, that the body of sin might be done away with, so that we would no longer be in bondage to sin. ^6

For he who has died has been freed from sin. ^7

But if we died with [[people/YHVH|Christ]], we believe that we will also live with him; ^8

knowing that [[people/YHVH|Christ]], being raised from the dead, dies no more. Death no more has dominion over him! ^9

For the death that he died, he died to sin one time; but the life that he lives, he lives to [[people/YHVH|God]]. ^10

Thus consider yourselves also to be dead to sin, but alive to [[people/YHVH|God]] in [[people/YHVH|Christ Jesus]] our Lord. ^11

Therefore don't let sin reign in your mortal body, that you should obey it in its lusts. ^12

Neither present your members to sin as instruments of unrighteousness, but present yourselves to [[people/YHVH|God]], as alive from the dead, and your members as instruments of righteousness to God. ^13

For sin will not have dominion over you.  For you are not under law, but under grace. ^14

What then?  Shall we sin, because we are not under law, but under grace?  May it never be! ^15

Don't you know that to whom you present yourselves as servants to obedience, his servants you are whom you obey; whether of sin to death, or of obedience to righteousness? ^16

But thanks be to [[people/YHVH|God]], that, whereas you were bondservants of sin, you became obedient from the heart to that form of teaching whereunto you were delivered. ^17

Being made free from sin, you became bondservants of righteousness. ^18

I speak in human terms because of the weakness of your flesh, for as you presented your members as servants to uncleanness and to wickedness upon wickedness, even so now present your members as servants to righteousness for sanctification. ^19

For when you were servants of sin, you were free in regard to righteousness. ^20

What fruit then did you have at that time in the things of which you are now ashamed?  For the end of those things is death. ^21

But now, being made free from sin, and having become servants of [[people/YHVH|God]], you have your fruit of sanctification, and the result of eternal life. ^22

For the wages of sin is death, but the free gift of [[people/YHVH_2|God]] is eternal life in Christ Jesus our [[people/YHVH|Lord]]. ^23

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