---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 4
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
## Chapter 4
Therefore seeing we have this ministry, even as we obtained mercy, we don't faint. ^1

But we have renounced the hidden things of shame, not walking in craftiness, nor handling the word of [[people/YHVH|God]] deceitfully; but by the manifestation of the truth commending ourselves to every man's conscience in the sight of God. ^2

Even if our Good News is veiled, it is veiled in those who perish; ^3

in whom the god of this world has blinded the minds of the unbelieving, that the light of the Good News of the glory of [[people/YHVH|Christ]], who is the image of [[people/YHVH|God]], should not dawn on them. ^4

For we don't preach ourselves, but [[people/YHVH|Christ Jesus]] as [[people/YHVH|Lord]], and ourselves as your servants for [[people/YHVH|Jesus]]' sake; ^5

seeing it is [[people/YHVH|God]] who said, "Light will shine out of darkness,"{Genesis 1:3} who has shone in our hearts, to give the light of the knowledge of the glory of God in the face of Jesus [[people/YHVH|Christ]]. ^6

But we have this treasure in clay vessels, that the exceeding greatness of the power may be of [[people/YHVH|God]], and not from ourselves. ^7

We are pressed on every side, yet not crushed; perplexed, yet not to despair; ^8

pursued, yet not forsaken; struck down, yet not destroyed; ^9

always carrying in the body the putting to death of the Lord [[people/YHVH|Jesus]], that the life of Jesus may also be revealed in our body. ^10

For we who live are always delivered to death for [[people/YHVH|Jesus]]' sake, that the life also of Jesus may be revealed in our mortal flesh. ^11

So then death works in us, but life in you. ^12

But having the same spirit of faith, according to that which is written, "I believed, and therefore I spoke."{Psalm 116:10} We also believe, and therefore also we speak; ^13

knowing that he who raised the Lord [[people/YHVH|Jesus]] will raise us also with Jesus, and will present us with you. ^14

For all things are for your sakes, that the grace, being multiplied through the many, may cause the thanksgiving to abound to the glory of [[people/YHVH|God]]. ^15

Therefore we don't faint, but though our outward man is decaying, yet our inward man is renewed day by day. ^16

For our light affliction, which is for the moment, works for us more and more exceedingly an eternal weight of glory; ^17

while we don't look at the things which are seen, but at the things which are not seen.  For the things which are seen are temporal, but the things which are not seen are eternal. ^18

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