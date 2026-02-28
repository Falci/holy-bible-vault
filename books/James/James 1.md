---
type: chapter
book: James 
book_id: 59 
chapter: 1
verses: 27
---
# James 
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
## Chapter 1
[[people/James_3|James]], a servant of [[people/YHVH|God]] and of the [[people/YHVH|Lord Jesus Christ]], to the twelve tribes which are in the Dispersion:  Greetings. ^1

Count it all joy, my brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."}, when you fall into various temptations, ^2

knowing that the testing of your faith produces endurance. ^3

Let endurance have its perfect work, that you may be perfect and complete, lacking in nothing. ^4

But if any of you lacks wisdom, let him ask of [[people/YHVH|God]], who gives to all liberally and without reproach; and it will be given to him. ^5

But let him ask in faith, without any doubting, for he who doubts is like a wave of the sea, driven by the wind and tossed. ^6

For let that man not think that he will receive anything from the Lord. ^7

He is a double-minded man, unstable in all his ways. ^8

But let the brother in humble circumstances glory in his high position; ^9

and the rich, in that he is made humble, because like the flower in the grass, he will pass away. ^10

For the sun arises with the scorching wind, and withers the grass, and the flower in it falls, and the beauty of its appearance perishes.  So also will the rich man fade away in his pursuits. ^11

Blessed is the man who endures temptation, for when he has been approved, he will receive the crown of life, which the Lord promised to those who love him. ^12

Let no man say when he is tempted, "I am tempted by [[people/YHVH|God]]," for God can't be tempted by evil, and he himself tempts no one. ^13

But each one is tempted, when he is drawn away by his own lust, and enticed. ^14

Then the lust, when it has conceived, bears sin; and the sin, when it is full grown, brings forth death. ^15

Don't be deceived, my beloved brothers. ^16

Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom can be no variation, nor turning shadow. ^17

Of his own will he brought us forth by the word of truth, that we should be a kind of first fruits of his creatures. ^18

So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger; ^19

for the anger of man doesn't produce the righteousness of [[people/YHVH|God]]. ^20

Therefore, putting away all filthiness and overflowing of wickedness, receive with humility the implanted word, which is able to save your souls{or, preserve your life.}. ^21

But be doers of the word, and not only hearers, deluding your own selves. ^22

For if anyone is a hearer of the word and not a doer, he is like a man looking at his natural face in a mirror; ^23

for he sees himself, and goes away, and immediately forgets what kind of man he was. ^24

But he who looks into the perfect law of freedom, and continues, not being a hearer who forgets, but a doer of the work, this man will be blessed in what he does. ^25

If anyone among you thinks himself to be religious while he doesn't bridle his tongue, but deceives his heart, this man's religion is worthless. ^26

Pure religion and undefiled before our [[people/YHVH|God]] and Father is this: to visit the fatherless and widows in their affliction, and to keep oneself unstained by the world. ^27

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