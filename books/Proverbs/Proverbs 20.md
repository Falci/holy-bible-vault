---
type: chapter
book: Proverbs 
book_id: 20 
chapter: 20
verses: 30
---
# Proverbs 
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
## Chapter 20
Wine is a mocker, and beer is a brawler.  Whoever is led astray by them is not wise. ^1

The terror of a king is like the roaring of a lion. He who provokes him to anger forfeits his own life. ^2

It is an honor for a man to keep aloof from strife; but every fool will be quarreling. ^3

The sluggard will not plow by reason of the winter; therefore he shall beg in harvest, and have nothing. ^4

Counsel in the heart of man is like deep water; but a man of understanding will draw it out. ^5

Many men claim to be men of unfailing love, but who can find a faithful man? ^6

A righteous man walks in integrity.  Blessed are his children after him. ^7

A king who sits on the throne of judgment scatters away all evil with his eyes. ^8

Who can say, "I have made my heart pure.  I am clean and without sin?" ^9

Differing weights and differing measures, both of them alike are an abomination to Yahweh. ^10

Even a child makes himself known by his doings, whether his work is pure, and whether it is right. ^11

The hearing ear, and the seeing eye, Yahweh has made even both of them. ^12

Don't love sleep, lest you come to poverty.  Open your eyes, and you shall be satisfied with bread. ^13

"It's no good, it's no good," says the buyer; but when he is gone his way, then he boasts. ^14

There is gold and abundance of rubies; but the lips of knowledge are a rare jewel. ^15

Take the garment of one who puts up collateral for a stranger; and hold him in pledge for a wayward woman. ^16

Fraudulent food is sweet to a man, but afterwards his mouth is filled with gravel. ^17

Plans are established by advice; by wise guidance you wage war! ^18

He who goes about as a tale-bearer reveals secrets; therefore don't keep company with him who opens wide his lips. ^19

Whoever curses his father or his mother, his lamp shall be put out in blackness of darkness. ^20

An inheritance quickly gained at the beginning, won't be blessed in the end. ^21

Don't say, "I will pay back evil."  Wait for Yahweh, and he will save you. ^22

Yahweh detests differing weights, and dishonest scales are not pleasing. ^23

A man's steps are from Yahweh; how then can man understand his way? ^24

It is a snare to a man to make a rash dedication, then later to consider his vows. ^25

A wise king winnows out the wicked, and drives the threshing wheel over them. ^26

The spirit of man is Yahweh's lamp, searching all his innermost parts. ^27

Love and faithfulness keep the king safe.  His throne is sustained by love. ^28

The glory of young men is their strength.  The splendor of old men is their gray hair. ^29

Wounding blows cleanse away evil, and beatings purge the innermost parts. ^30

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