---
type: chapter
book: 1 Timothy 
book_id: 54 
chapter: 6
verses: 21
---
# 1 Timothy 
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
Let as many as are bondservants under the yoke count their own masters worthy of all honor, that the name of [[people/YHVH|God]] and the doctrine not be blasphemed. ^1

Those who have believing masters, let them not despise them, because they are brothers, but rather let them serve them, because those who partake of the benefit are believing and beloved. Teach and exhort these things. ^2

If anyone teaches a different doctrine, and doesn't consent to sound words, the words of our [[people/YHVH|Lord Jesus Christ]], and to the doctrine which is according to godliness, ^3

he is conceited, knowing nothing, but obsessed with arguments, disputes, and word battles, from which come envy, strife, reviling, evil suspicions, ^4

constant friction of people of corrupt minds and destitute of the truth, who suppose that godliness is a means of gain. Withdraw yourself from such.{NU omits "Withdraw yourself from such."} ^5

But godliness with contentment is great gain. ^6

For we brought nothing into the world, and we certainly can't carry anything out. ^7

But having food and clothing, we will be content with that. ^8

But those who are determined to be rich fall into a temptation and a snare and many foolish and harmful lusts, such as drown men in ruin and destruction. ^9

For the love of money is a root of all kinds of evil. Some have been led astray from the faith in their greed, and have pierced themselves through with many sorrows. ^10

But you, [[people/Timothy|man of God]], flee these things, and follow after righteousness, godliness, faith, love, patience, and gentleness. ^11

Fight the good fight of faith.  Lay hold of the eternal life to which you were called, and you confessed the good confession in the sight of many witnesses. ^12

I charge you before [[people/YHVH|God]], who gives life to all things, and before [[people/YHVH|Christ Jesus]], who before [[people/Pilate|Pontius Pilate]] testified the good confession, ^13

that you keep the commandment without spot, blameless, until the appearing of our [[people/YHVH|Lord Jesus Christ]]; ^14

which in its own times he will show, who is the blessed and only Ruler, the [[people/YHVH|King of kings]], and [[people/YHVH|Lord of lords]]; ^15

who alone has immortality, dwelling in unapproachable light; whom no man has seen, nor can see:  to whom be honor and eternal power.  Amen. ^16

Charge those who are rich in this present world that they not be haughty, nor have their hope set on the uncertainty of riches, but on the living [[people/YHVH|God]], who richly provides us with everything to enjoy; ^17

that they do good, that they be rich in good works, that they be ready to distribute, willing to communicate; ^18

laying up in store for themselves a good foundation against the time to come, that they may lay hold of eternal life. ^19

[[people/Timothy|Timothy]], guard that which is committed to you, turning away from the empty chatter and oppositions of the knowledge which is falsely so called; ^20

which some professing have erred concerning the faith. Grace be with you.  Amen. ^21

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