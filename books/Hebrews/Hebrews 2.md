---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 2
verses: 18
---
# Hebrews 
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
Therefore we ought to pay greater attention to the things that were heard, lest perhaps we drift away. ^1

For if the word spoken through angels proved steadfast, and every transgression and disobedience received a just recompense; ^2

how will we escape if we neglect so great a salvation-- which at the first having been spoken through the [[people/YHVH|Lord]], was confirmed to us by those who heard; ^3

[[people/YHVH|God]] also testifying with them, both by signs and wonders, by various works of power, and by gifts of the Holy Spirit, according to his own will? ^4

For he didn't subject the world to come, of which we speak, to angels. ^5

But one has somewhere testified, saying, "What is man, that you think of him?  Or the son of man, that you care for him? ^6

You made him a little lower than the angels.  You crowned him with glory and honor.{TR adds "and set him over the works of your hands"} ^7

You have put all things in subjection under his feet."{Psalm 8:4-6} For in that he subjected all things to him, he left nothing that is not subject to him.  But now we don't see all things subjected to him, yet. ^8

But we see him who has been made a little lower than the angels, [[people/YHVH|Jesus]], because of the suffering of death crowned with glory and honor, that by the grace of [[people/YHVH|God]] he should taste of death for everyone. ^9

For it became him, for whom are all things, and through whom are all things, in bringing many children to glory, to make the author of their salvation perfect through sufferings. ^10

For both he who sanctifies and those who are sanctified are all from one, for which cause he is not ashamed to call them brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."}, ^11

saying, "I will declare your name to my brothers.  In the midst of the congregation I will sing your praise."{Psalm 22:22} ^12

Again, "I will put my trust in him."{Isaiah 8:17} Again, "Behold, here I am with the children whom [[people/YHVH|God]] has given me."{Isaiah 8:18} ^13

Since then the children have shared in flesh and blood, he also himself in like manner partook of the same, that through death he might bring to nothing him who had the power of death, that is, [[people/Satan|the devil]], ^14

and might deliver all of them who through fear of death were all their lifetime subject to bondage. ^15

For most certainly, he doesn't give help to angels, but he gives help to the seed of [[people/Abram|Abraham]]. ^16

Therefore he was obligated in all things to be made like his brothers, that he might become a merciful and faithful high priest in things pertaining to [[people/YHVH_2|God]], to make atonement for the sins of the people. ^17

For in that he himself has suffered being tempted, he is able to help those who are tempted. ^18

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