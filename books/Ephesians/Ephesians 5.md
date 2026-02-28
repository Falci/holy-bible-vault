---
type: chapter
book: Ephesians 
book_id: 49 
chapter: 5
verses: 33
---
# Ephesians 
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
Be therefore imitators of [[people/YHVH|God]], as beloved children. ^1

Walk in love, even as [[people/YHVH|Christ]] also loved you, and gave himself up for us, an offering and a sacrifice to [[people/YHVH|God]] for a sweet-smelling fragrance. ^2

But sexual immorality, and all uncleanness, or covetousness, let it not even be mentioned among you, as becomes saints; ^3

nor filthiness, nor foolish talking, nor jesting, which are not appropriate; but rather giving of thanks. ^4

Know this for sure, that no sexually immoral person, nor unclean person, nor covetous man, who is an idolater, has any inheritance in the Kingdom of [[people/YHVH|Christ]] and [[people/YHVH|God]]. ^5

Let no one deceive you with empty words.  For because of these things, the wrath of [[people/YHVH|God]] comes on the children of disobedience. ^6

Therefore don't be partakers with them. ^7

For you were once darkness, but are now light in the [[people/YHVH|Lord]]. Walk as children of light, ^8

for the fruit of the Spirit is in all goodness and righteousness and truth, ^9

proving what is well pleasing to the [[people/YHVH|Lord]]. ^10

Have no fellowship with the unfruitful works of darkness, but rather even reprove them. ^11

For the things which are done by them in secret, it is a shame even to speak of. ^12

But all things, when they are reproved, are revealed by the light, for everything that reveals is light. ^13

Therefore he says, "Awake, you who sleep, and arise from the dead, and [[people/YHVH|Christ]] will shine on you." ^14

Therefore watch carefully how you walk, not as unwise, but as wise; ^15

redeeming the time, because the days are evil. ^16

Therefore don't be foolish, but understand what the will of the [[people/YHVH|Lord]] is. ^17

Don't be drunken with wine, in which is dissipation, but be filled with the Spirit, ^18

speaking to one another in psalms, hymns, and spiritual songs; singing, and singing praises in your heart to the [[people/YHVH|Lord]]; ^19

giving thanks always concerning all things in the name of our [[people/YHVH|Lord Jesus Christ]], to [[people/YHVH_2|God]], even the [[people/YHVH_2|Father]]; ^20

subjecting yourselves one to another in the fear of [[people/YHVH|Christ]]. ^21

Wives, be subject to your own husbands, as to the [[people/YHVH|Lord]]. ^22

For the husband is the head of the wife, and [[people/YHVH|Christ]] also is the head of the assembly, being himself the savior of the body. ^23

But as the assembly is subject to [[people/YHVH|Christ]], so let the wives also be to their own husbands in everything. ^24

Husbands, love your wives, even as [[people/YHVH|Christ]] also loved the assembly, and gave himself up for it; ^25

that he might sanctify it, having cleansed it by the washing of water with the word, ^26

that he might present the assembly to himself gloriously, not having spot or wrinkle or any such thing; but that it should be holy and without blemish. ^27

Even so husbands also ought to love their own wives as their own bodies.  He who loves his own wife loves himself. ^28

For no man ever hated his own flesh; but nourishes and cherishes it, even as the Lord also does the assembly; ^29

because we are members of his body, of his flesh and bones. ^30

"For this cause a man will leave his father and mother, and will be joined to his wife.  The two will become one flesh."{Genesis 2:24} ^31

This mystery is great, but I speak concerning [[people/YHVH|Christ]] and of the assembly. ^32

Nevertheless each of you must also love his own wife even as himself; and let the wife see that she respects her husband. ^33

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