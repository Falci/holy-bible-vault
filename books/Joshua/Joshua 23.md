---
type: chapter
book: Joshua 
book_id: 6 
chapter: 23
verses: 16
---
# Joshua 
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
## Chapter 23
It happened after many days, when Yahweh had given rest to Israel from all their enemies round about, and [[people/Joshua|Joshua]] was old and well stricken in years; ^1

that [[people/Joshua|Joshua]] called for all Israel, for their elders and for their heads, and for their judges and for their officers, and said to them, I am old and well stricken in years: ^2

and you have seen all that Yahweh your God has done to all these nations because of you; for Yahweh your God, he it is that has fought for you. ^3

Behold, I have allotted to you these nations that remain, to be an inheritance for your tribes, from the Jordan, with all the nations that I have cut off, even to the great sea toward the going down of the sun. ^4

Yahweh your God, he will thrust them out from before you, and drive them from out of your sight; and you shall possess their land, as Yahweh your God spoke to you. ^5

Therefore be you very courageous to keep and to do all that is written in the book of the law of [[people/Moses|Moses]], that you not turn aside from it to the right hand or to the left; ^6

that you not come among these nations, these that remain among you; neither make mention of the name of their gods, nor cause to swear [by them], neither serve them, nor bow down yourselves to them; ^7

but cleave to Yahweh your God, as you have done to this day. ^8

For Yahweh has driven out from before you great nations and strong: but as for you, no man has stood before you to this day. ^9

One man of you shall chase a thousand; for Yahweh your God, he it is who fights for you, as he spoke to you. ^10

Take good heed therefore to yourselves, that you love Yahweh your God. ^11

Else if you do at all go back, and cleave to the remnant of these nations, even these who remain among you, and make marriages with them, and go in to them, and they to you; ^12

know for a certainty that Yahweh your God will no more drive these nations from out of your sight; but they shall be a snare and a trap to you, and a scourge in your sides, and thorns in your eyes, until you perish from off this good land which Yahweh your God has given you. ^13

Behold, this day I am going the way of all the earth: and you know in all your hearts and in all your souls, that not one thing has failed of all the good things which Yahweh your God spoke concerning you; all are happen to you, not one thing has failed of it. ^14

It shall happen, that as all the good things are come on you of which Yahweh your God spoke to you, so will Yahweh bring on you all the evil things, until he have destroyed you from off this good land which Yahweh your God has given you. ^15

When you disobey the covenant of Yahweh your God, which he commanded you, and go and serve other gods, and bow down yourselves to them; then will the anger of Yahweh be kindled against you, and you shall perish quickly from off the good land which he has given to you. ^16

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