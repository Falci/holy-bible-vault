---
type: chapter
book: 2 Timothy 
book_id: 55 
chapter: 2
verses: 26
---
# 2 Timothy 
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
You therefore, my child, be strengthened in the grace that is in [[people/YHVH|Christ Jesus]]. ^1

The things which you have heard from me among many witnesses, commit the same to faithful men, who will be able to teach others also. ^2

You therefore must endure hardship, as a good soldier of [[people/YHVH|Christ Jesus]]. ^3

No soldier on duty entangles himself in the affairs of life, that he may please him who enrolled him as a soldier. ^4

Also, if anyone competes in athletics, he isn't crowned unless he has competed by the rules. ^5

The farmers who labor must be the first to get a share of the crops. ^6

Consider what I say, and may the [[people/YHVH|Lord]] give you understanding in all things. ^7

Remember [[people/YHVH|Jesus Christ]], risen from the dead, of the seed of [[people/David|David]], according to my Good News, ^8

in which I suffer hardship to the point of chains as a criminal. But [[people/YHVH|God]]'s word isn't chained. ^9

Therefore I endure all things for the chosen ones' sake, that they also may obtain the salvation which is in [[people/YHVH|Christ Jesus]] with eternal glory. ^10

This saying is faithful:  "For if we died with him, we will also live with him. ^11

If we endure, we will also reign with him.  If we deny him, he also will deny us. ^12

If we are faithless, he remains faithful.  He can't deny himself." ^13

Remind them of these things, charging them in the sight of the Lord, that they don't argue about words, to no profit, to the subverting of those who hear. ^14

Give diligence to present yourself approved by [[people/YHVH|God]], a workman who doesn't need to be ashamed, properly handling the Word of Truth. ^15

But shun empty chatter, for they will proceed further in ungodliness, ^16

and their word will consume like gangrene, of whom is [[people/Hymenaeus|Hymenaeus]] and [[people/Philetus|Philetus]]; ^17

men who have erred concerning the truth, saying that the resurrection is already past, and overthrowing the faith of some. ^18

However [[people/YHVH|God]]'s firm foundation stands, having this seal, "The [[people/YHVH|Lord]] knows those who are his,"{Numbers 16:5} and, "Let every one who names the name of the Lord{TR reads "Christ" instead of "the Lord"} depart from unrighteousness." ^19

Now in a large house there are not only vessels of gold and of silver, but also of wood and of clay.  Some are for honor, and some for dishonor. ^20

If anyone therefore purges himself from these, he will be a vessel for honor, sanctified, and suitable for the master's use, prepared for every good work. ^21

Flee from youthful lusts; but pursue righteousness, faith, love, and peace with those who call on the [[people/YHVH|Lord]] out of a pure heart. ^22

But refuse foolish and ignorant questionings, knowing that they generate strife. ^23

The [[people/YHVH|Lord]]'s servant must not quarrel, but be gentle towards all, able to teach, patient, ^24

in gentleness correcting those who oppose him:  perhaps [[people/YHVH|God]] may give them repentance leading to a full knowledge of the truth, ^25

and they may recover themselves out of [[people/Satan|the devil]]'s snare, having been taken captive by him to his will. ^26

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