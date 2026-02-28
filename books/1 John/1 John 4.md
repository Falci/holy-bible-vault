---
type: chapter
book: 1 John 
book_id: 62 
chapter: 4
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
## Chapter 4
Beloved, don't believe every spirit, but test the spirits, whether they are of [[people/YHVH|God]], because many false prophets have gone out into the world. ^1

By this you know the Spirit of [[people/YHVH|God]]:  every spirit who confesses that [[people/YHVH|Jesus Christ]] has come in the flesh is of God, ^2

and every spirit who doesn't confess that [[people/YHVH|Jesus]] Christ has come in the flesh is not of [[people/YHVH|God]], and this is the spirit of the antichrist, of whom you have heard that it comes. Now it is in the world already. ^3

You are of [[people/YHVH|God]], little children, and have overcome them; because greater is he who is in you than he who is in the world. ^4

They are of the world.  Therefore they speak of the world, and the world hears them. ^5

We are of [[people/YHVH|God]].  He who knows God listens to us. He who is not of God doesn't listen to us.  By this we know the spirit of truth, and the spirit of error. ^6

Beloved, let us love one another, for love is of [[people/YHVH|God]]; and everyone who loves is born of God, and knows God. ^7

He who doesn't love doesn't know [[people/YHVH|God]], for God is love. ^8

By this [[people/YHVH|God]]'s love was revealed in us, that [[people/YHVH_2|God]] has sent his one and only [[people/YHVH|Son]] into the world that we might live through him. ^9

In this is love, not that we loved [[people/YHVH_2|God]], but that he loved us, and sent his [[people/YHVH|Son]] as the atoning sacrifice{"atoning sacrifice" is from the Greek "hilasmos," an appeasing, propitiating, or the means of appeasement or propitiation--the sacrifice that turns away God's wrath because of our sin.} for our sins. ^10

Beloved, if [[people/YHVH_2|God]] loved us in this way, we also ought to love one another. ^11

No one has seen [[people/YHVH_2|God]] at any time.  If we love one another, God remains in us, and his love has been perfected in us. ^12

By this we know that we remain in him and he in us, because he has given us of his Spirit. ^13

We have seen and testify that the [[people/YHVH_2|Father]] has sent the [[people/YHVH|Son]] as the [[people/YHVH|Savior]] of the world. ^14

Whoever confesses that [[people/YHVH|Jesus]] is the [[people/YHVH|Son of God]], [[people/YHVH_2|God]] remains in him, and he in God. ^15

We know and have believed the love which [[people/YHVH_2|God]] has for us. God is love, and he who remains in love remains in God, and God remains in him. ^16

In this love has been made perfect among us, that we may have boldness in the day of judgment, because as he is, even so are we in this world. ^17

There is no fear in love; but perfect love casts out fear, because fear has punishment.  He who fears is not made perfect in love. ^18

We love Him, because he first loved us. ^19

If a man says, "I love [[people/YHVH_2|God]]," and hates his brother, he is a liar; for he who doesn't love his brother whom he has seen, how can he love God whom he has not seen? ^20

This commandment we have from him, that he who loves [[people/YHVH_2|God]] should also love his brother. ^21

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