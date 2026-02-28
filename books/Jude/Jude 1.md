---
type: chapter
book: Jude 
book_id: 65 
chapter: 1
verses: 25
---
# Jude 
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
[[people/Judas_2|Jude]],{or, Judah} a servant of [[people/YHVH|Jesus Christ]], and brother of [[people/James_3|James]], to those who are called, sanctified by God the Father, and kept for Jesus Christ: ^1

Mercy to you and peace and love be multiplied. ^2

Beloved, while I was very eager to write to you about our common salvation, I was constrained to write to you exhorting you to contend earnestly for the faith which was once for all delivered to the saints. ^3

For there are certain men who crept in secretly, even those who were long ago written about for this condemnation: ungodly men, turning the grace of our [[people/YHVH|God]] into lasciviousness, and denying our only [[people/YHVH|Master]], God, and [[people/YHVH|Lord]], [[people/YHVH|Jesus Christ]]. ^4

Now I desire to remind you, though you already know this, that the Lord, having saved a people out of the land of Egypt, afterward destroyed those who didn't believe. ^5

Angels who didn't keep their first domain, but deserted their own dwelling place, he has kept in everlasting bonds under darkness for the judgment of the great day. ^6

Even as Sodom and Gomorrah, and the cities around them, having, in the same way as these, given themselves over to sexual immorality and gone after strange flesh, are set forth as an example, suffering the punishment of eternal fire. ^7

Yet in like manner these also in their dreaming defile the flesh, despise authority, and slander celestial beings. ^8

But [[people/Michael_9|Michael]], the archangel, when contending with [[people/Satan|the devil]] and arguing about the body of [[people/Moses|Moses]], dared not bring against him an abusive condemnation, but said, "May the [[people/YHVH|Lord]] rebuke you!" ^9

But these speak evil of whatever things they don't know. What they understand naturally, like the creatures without reason, they are destroyed in these things. ^10

Woe to them!  For they went in the way of [[people/Cain|Cain]], and ran riotously in the error of [[people/Balaam|Balaam]] for hire, and perished in [[people/Korah_3|Korah]]'s rebellion. ^11

These are hidden rocky reefs in your love feasts when they feast with you, shepherds who without fear feed themselves; clouds without water, carried along by winds; autumn leaves without fruit, twice dead, plucked up by the roots; ^12

wild waves of the sea, foaming out their own shame; wandering stars, for whom the blackness of darkness has been reserved forever. ^13

About these also [[people/Enoch_2|Enoch]], the seventh from [[people/Adam|Adam]], prophesied, saying, "Behold, the Lord came with ten thousands of his holy ones, ^14

to execute judgment on all, and to convict all the ungodly of all their works of ungodliness which they have done in an ungodly way, and of all the hard things which ungodly sinners have spoken against him." ^15

These are murmurers and complainers, walking after their lusts (and their mouth speaks proud things), showing respect of persons to gain advantage. ^16

But you, beloved, remember the words which have been spoken before by the apostles of our [[people/YHVH|Lord Jesus Christ]]. ^17

They said to you that "In the last time there will be mockers, walking after their own ungodly lusts." ^18

These are they who cause divisions, and are sensual, not having the Spirit. ^19

But you, beloved, keep building up yourselves on your most holy faith, praying in the Holy Spirit. ^20

Keep yourselves in the love of [[people/YHVH|God]], looking for the mercy of our [[people/YHVH|Lord Jesus Christ]] to eternal life. ^21

On some have compassion, making a distinction, ^22

and some save, snatching them out of the fire with fear, hating even the clothing stained by the flesh. ^23

Now to him who is able to keep them{TR and NU read "you"} from stumbling, and to present you faultless before the presence of his glory in great joy, ^24

to [[people/YHVH|God our Savior]], who alone is wise, be glory and majesty, dominion and power, both now and forever.  Amen. ^25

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