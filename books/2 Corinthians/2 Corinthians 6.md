---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 6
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
## Chapter 6
Working together, we entreat also that you not receive the grace of [[people/YHVH|God]] in vain, ^1

for he says, "At an acceptable time I listened to you, in a day of salvation I helped you."{Isaiah 49:8} Behold, now is the acceptable time.  Behold, now is the day of salvation. ^2

We give no occasion of stumbling in anything, that our service may not be blamed, ^3

but in everything commending ourselves, as servants of [[people/YHVH|God]], in great endurance, in afflictions, in hardships, in distresses, ^4

in beatings, in imprisonments, in riots, in labors, in watchings, in fastings; ^5

in pureness, in knowledge, in patience, in kindness, in the Holy Spirit, in sincere love, ^6

in the word of truth, in the power of [[people/YHVH|God]]; by the armor of righteousness on the right hand and on the left, ^7

by glory and dishonor, by evil report and good report; as deceivers, and yet true; ^8

as unknown, and yet well known; as dying, and behold, we live; as punished, and not killed; ^9

as sorrowful, yet always rejoicing; as poor, yet making many rich; as having nothing, and yet possessing all things. ^10

Our mouth is open to you, Corinthians.  Our heart is enlarged. ^11

You are not restricted by us, but you are restricted by your own affections. ^12

Now in return, I speak as to my children, you also be open wide. ^13

Don't be unequally yoked with unbelievers, for what fellowship have righteousness and iniquity?  Or what communion has light with darkness? ^14

What agreement has [[people/YHVH|Christ]] with Belial?  Or what portion has a believer with an unbeliever? ^15

What agreement has a temple of [[people/YHVH|God]] with idols? For you are a temple of the living God.  Even as God said, "I will dwell in them, and walk in them; and I will be their God, and they will be my people."{Leviticus 26:12; Jeremiah 32:38; Ezekiel 37:27} ^16

Therefore, "'Come out from among them, and be separate,' says the [[people/YHVH|Lord]].  'Touch no unclean thing.  I will receive you.{Isaiah 52:11; Ezekiel 20:34,41} ^17

I will be to you a Father.  You will be to me sons and daughters,' says the [[people/YHVH|Lord Almighty]]."{2 Samuel 7:14; 7:8} ^18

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