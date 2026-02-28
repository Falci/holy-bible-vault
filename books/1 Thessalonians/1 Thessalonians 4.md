---
type: chapter
book: 1 Thessalonians 
book_id: 52 
chapter: 4
verses: 18
---
# 1 Thessalonians 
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
Finally then, brothers, we beg and exhort you in the [[people/YHVH|Lord Jesus]], that as you received from us how you ought to walk and to please [[people/YHVH|God]], that you abound more and more. ^1

For you know what charge we gave you through the [[people/YHVH|Lord Jesus]]. ^2

For this is the will of [[people/YHVH|God]]:  your sanctification, that you abstain from sexual immorality, ^3

that each one of you know how to possess himself of his own vessel in sanctification and honor, ^4

not in the passion of lust, even as the Gentiles who don't know [[people/YHVH|God]]; ^5

that no one should take advantage of and wrong a brother or sister in this matter; because the [[people/YHVH|Lord]] is an avenger in all these things, as also we forewarned you and testified. ^6

For [[people/YHVH|God]] called us not for uncleanness, but in sanctification. ^7

Therefore he who rejects this doesn't reject man, but [[people/YHVH|God]], who has also given his Holy Spirit to you. ^8

But concerning brotherly love, you have no need that one write to you.  For you yourselves are taught by [[people/YHVH|God]] to love one another, ^9

for indeed you do it toward all the brothers who are in all Macedonia.  But we exhort you, brothers, that you abound more and more; ^10

and that you make it your ambition to lead a quiet life, and to do your own business, and to work with your own hands, even as we charged you; ^11

that you may walk properly toward those who are outside, and may have need of nothing. ^12

But we don't want you to be ignorant, brothers, concerning those who have fallen asleep, so that you don't grieve like the rest, who have no hope. ^13

For if we believe that [[people/YHVH|Jesus]] died and rose again, even so [[people/YHVH|God]] will bring with him those who have fallen asleep in Jesus. ^14

For this we tell you by the word of the [[people/YHVH|Lord]], that we who are alive, who are left to the coming of the Lord, will in no way precede those who have fallen asleep. ^15

For the [[people/YHVH|Lord]] himself will descend from heaven with a shout, with the voice of the archangel, and with [[people/YHVH|God]]'s trumpet. The dead in [[people/YHVH|Christ]] will rise first, ^16

then we who are alive, who are left, will be caught up together with them in the clouds, to meet the [[people/YHVH|Lord]] in the air. So we will be with the Lord forever. ^17

Therefore comfort one another with these words. ^18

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