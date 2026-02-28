---
type: chapter
book: 1 John 
book_id: 62 
chapter: 2
verses: 29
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
## Chapter 2
My little children, I write these things to you so that you may not sin.  If anyone sins, we have a Counselor{Greek Parakleton: Counselor, Helper, Intercessor, [[people/YHVH|Advocate]], and Comfortor.} with the [[people/YHVH_2|Father]], [[people/YHVH|Jesus Christ]], the righteous. ^1

And he is the atoning sacrifice{"atoning sacrifice" is from the Greek "hilasmos," an appeasing, propitiating, or the means of appeasement or propitiation--the sacrifice that turns away God's wrath because of our sin.} for our sins, and not for ours only, but also for the whole world. ^2

This is how we know that we know him:  if we keep his commandments. ^3

One who says, "I know him," and doesn't keep his commandments, is a liar, and the truth isn't in him. ^4

But whoever keeps his word, [[people/YHVH|God]]'s love has most certainly been perfected in him.  This is how we know that we are in him: ^5

he who says he remains in him ought himself also to walk just like he walked. ^6

Brothers, I write no new commandment to you, but an old commandment which you had from the beginning.  The old commandment is the word which you heard from the beginning. ^7

Again, I write a new commandment to you, which is true in him and in you; because the darkness is passing away, and the true light already shines. ^8

He who says he is in the light and hates his brother, is in the darkness even until now. ^9

He who loves his brother remains in the light, and there is no occasion for stumbling in him. ^10

But he who hates his brother is in the darkness, and walks in the darkness, and doesn't know where he is going, because the darkness has blinded his eyes. ^11

I write to you, little children, because your sins are forgiven you for his name's sake. ^12

I write to you, fathers, because you know him who is from the beginning.  I write to you, young men, because you have overcome the evil one.  I write to you, little children, because you know the [[people/YHVH_2|Father]]. ^13

I have written to you, fathers, because you know him who is from the beginning.  I have written to you, young men, because you are strong, and the word of [[people/YHVH|God]] remains in you, and you have overcome the evil one. ^14

Don't love the world, neither the things that are in the world. If anyone loves the world, the [[people/YHVH_2|Father]]'s love isn't in him. ^15

For all that is in the world, the lust of the flesh, the lust of the eyes, and the pride of life, isn't the [[people/YHVH_2|Father]]'s, but is the world's. ^16

The world is passing away with its lusts, but he who does [[people/YHVH_2|God]]'s will remains forever. ^17

Little children, these are the end times, and as you heard that the [[people/Antichrist|Antichrist]] is coming, even now many antichrists have arisen. By this we know that it is the final hour. ^18

They went out from us, but they didn't belong to us; for if they had belonged to us, they would have continued with us. But they left, that they might be revealed that none of them belong to us. ^19

You have an anointing from the [[people/YHVH|Holy One]], and you know the truth. ^20

I have not written to you because you don't know the truth, but because you know it, and because no lie is of the truth. ^21

Who is the liar but he who denies that [[people/YHVH|Jesus]] is the [[people/YHVH|Christ]]?  This is the [[people/Antichrist|Antichrist]], he who denies the [[people/YHVH_2|Father]] and the [[people/YHVH|Son]]. ^22

Whoever denies the [[people/YHVH|Son]], the same doesn't have the [[people/YHVH_2|Father]]. He who confesses the Son has the Father also. ^23

Therefore, as for you, let that remain in you which you heard from the beginning.  If that which you heard from the beginning remains in you, you also will remain in the [[people/YHVH|Son]], and in the [[people/YHVH_2|Father]]. ^24

This is the promise which he promised us, the eternal life. ^25

These things I have written to you concerning those who would lead you astray. ^26

As for you, the anointing which you received from him remains in you, and you don't need for anyone to teach you. But as his anointing teaches you concerning all things, and is true, and is no lie, and even as it taught you, you will remain in him. ^27

Now, little children, remain in him, that when he appears, we may have boldness, and not be ashamed before him at his coming. ^28

If you know that he is righteous, you know that everyone who practices righteousness is born of him. ^29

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