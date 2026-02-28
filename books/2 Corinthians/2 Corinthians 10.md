---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 10
verses: 18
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
## Chapter 10
Now I [[people/Saul_2|Paul]], myself, entreat you by the humility and gentleness of [[people/YHVH|Christ]]; I who in your presence am lowly among you, but being absent am of good courage toward you. ^1

Yes, I beg you that I may not, when present, show courage with the confidence with which I intend to be bold against some, who consider us to be walking according to the flesh. ^2

For though we walk in the flesh, we don't wage war according to the flesh; ^3

for the weapons of our warfare are not of the flesh, but mighty before God to the throwing down of strongholds, ^4

throwing down imaginations and every high thing that is exalted against the knowledge of [[people/YHVH|God]], and bringing every thought into captivity to the obedience of [[people/YHVH|Christ]]; ^5

and being in readiness to avenge all disobedience, when your obedience will be made full. ^6

Do you look at things only as they appear in front of your face? If anyone trusts in himself that he is [[people/YHVH|Christ]]'s, let him consider this again with himself, that, even as he is Christ's, so also we are Christ's. ^7

For though I should boast somewhat abundantly concerning our authority, (which the [[people/YHVH|Lord]] gave for building you up, and not for casting you down) I will not be disappointed, ^8

that I may not seem as if I desire to terrify you by my letters. ^9

For, "His letters," they say, "are weighty and strong, but his bodily presence is weak, and his speech is despised." ^10

Let such a person consider this, that what we are in word by letters when we are absent, such are we also in deed when we are present. ^11

For we are not bold to number or compare ourselves with some of those who commend themselves.  But they themselves, measuring themselves by themselves, and comparing themselves with themselves, are without understanding. ^12

But we will not boast beyond proper limits, but within the boundaries with which [[people/YHVH|God]] appointed to us, which reach even to you. ^13

For we don't stretch ourselves too much, as though we didn't reach to you.  For we came even as far as to you with the Good News of [[people/YHVH|Christ]], ^14

not boasting beyond proper limits in other men's labors, but having hope that as your faith grows, we will be abundantly enlarged by you in our sphere of influence, ^15

so as to preach the Good News even to the parts beyond you, not to boast in what someone else has already done. ^16

But "he who boasts, let him boast in the Lord."{Jeremiah 9:24} ^17

For it isn't he who commends himself who is approved, but whom the [[people/YHVH|Lord]] commends. ^18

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