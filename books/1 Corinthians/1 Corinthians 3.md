---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 3
verses: 23
---
# 1 Corinthians 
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
Brothers, I couldn't speak to you as to spiritual, but as to fleshly, as to babies in [[people/YHVH|Christ]]. ^1

I fed you with milk, not with meat; for you weren't yet ready. Indeed, not even now are you ready, ^2

for you are still fleshly.  For insofar as there is jealousy, strife, and factions among you, aren't you fleshly, and don't you walk in the ways of men? ^3

For when one says, "I follow [[people/Saul_2|Paul]]," and another, "I follow [[people/Apollos|Apollos]]," aren't you fleshly? ^4

Who then is [[people/Apollos|Apollos]], and who is [[people/Saul_2|Paul]], but servants through whom you believed; and each as the [[people/YHVH|Lord]] gave to him? ^5

I planted.  [[people/Apollos|Apollos]] watered.  But [[people/YHVH|God]] gave the increase. ^6

So then neither he who plants is anything, nor he who waters, but [[people/YHVH|God]] who gives the increase. ^7

Now he who plants and he who waters are the same, but each will receive his own reward according to his own labor. ^8

For we are [[people/YHVH|God]]'s fellow workers.  You are God's farming, God's building. ^9

According to the grace of [[people/YHVH|God]] which was given to me, as a wise master builder I laid a foundation, and another builds on it. But let each man be careful how he builds on it. ^10

For no one can lay any other foundation than that which has been laid, which is [[people/YHVH|Jesus Christ]]. ^11

But if anyone builds on the foundation with gold, silver, costly stones, wood, hay, or stubble; ^12

each man's work will be revealed.  For the Day will declare it, because it is revealed in fire; and the fire itself will test what sort of work each man's work is. ^13

If any man's work remains which he built on it, he will receive a reward. ^14

If any man's work is burned, he will suffer loss, but he himself will be saved, but as through fire. ^15

Don't you know that you are a temple of [[people/YHVH|God]], and that God's Spirit lives in you? ^16

If anyone destroys the temple of [[people/YHVH|God]], God will destroy him; for God's temple is holy, which you are. ^17

Let no one deceive himself.  If anyone thinks that he is wise among you in this world, let him become a fool, that he may become wise. ^18

For the wisdom of this world is foolishness with [[people/YHVH|God]].  For it is written, "He has taken the wise in their craftiness."{Job 5:13} ^19

And again, "The Lord knows the reasoning of the wise, that it is worthless."{Psalm 94:11} ^20

Therefore let no one boast in men.  For all things are yours, ^21

whether [[people/Saul_2|Paul]], or [[people/Apollos|Apollos]], or [[people/Simon|Cephas]], or the world, or life, or death, or things present, or things to come. All are yours, ^22

and you are [[people/YHVH|Christ]]'s, and Christ is [[people/YHVH_2|God]]'s. ^23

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