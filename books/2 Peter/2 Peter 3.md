---
type: chapter
book: 2 Peter 
book_id: 61 
chapter: 3
verses: 18
---
# 2 Peter 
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
## Chapter 3
This is now, beloved, the second letter that I have written to you; and in both of them I stir up your sincere mind by reminding you; ^1

that you should remember the words which were spoken before by the holy prophets, and the commandments of us, the apostles of the [[people/YHVH|Lord]] and [[people/YHVH|Savior]]: ^2

knowing this first, that in the last days mockers will come, walking after their own lusts, ^3

and saying, "Where is the promise of his coming?  For, from the day that the fathers fell asleep, all things continue as they were from the beginning of the creation." ^4

For this they willfully forget, that there were heavens from of old, and an earth formed out of water and amid water, by the word of [[people/YHVH|God]]; ^5

by which means the world that then was, being overflowed with water, perished. ^6

But the heavens that now are, and the earth, by the same word have been stored up for fire, being reserved against the day of judgment and destruction of ungodly men. ^7

But don't forget this one thing, beloved, that one day is with the [[people/YHVH|Lord]] as a thousand years, and a thousand years as one day. ^8

The [[people/YHVH|Lord]] is not slow concerning his promise, as some count slowness; but is patient with us, not wishing that any should perish, but that all should come to repentance. ^9

But the day of the [[people/YHVH|Lord]] will come as a thief in the night; in which the heavens will pass away with a great noise, and the elements will be dissolved with fervent heat, and the earth and the works that are in it will be burned up. ^10

Therefore since all these things will be destroyed like this, what kind of people ought you to be in holy living and godliness, ^11

looking for and earnestly desiring the coming of the day of [[people/YHVH|God]], which will cause the burning heavens to be dissolved, and the elements will melt with fervent heat? ^12

But, according to his promise, we look for new heavens and a new earth, in which righteousness dwells. ^13

Therefore, beloved, seeing that you look for these things, be diligent to be found in peace, without blemish and blameless in his sight. ^14

Regard the patience of our [[people/YHVH|Lord]] as salvation; even as our beloved brother [[people/Saul_2|Paul]] also, according to the wisdom given to him, wrote to you; ^15

as also in all of his letters, speaking in them of these things. In those, there are some things that are hard to understand, which the ignorant and unsettled twist, as they also do to the other Scriptures, to their own destruction. ^16

You therefore, beloved, knowing these things beforehand, beware, lest being carried away with the error of the wicked, you fall from your own steadfastness. ^17

But grow in the grace and knowledge of our [[people/YHVH|Lord]] and [[people/YHVH|Savior]] [[people/YHVH|Jesus Christ]].  To him be the glory both now and forever.  Amen. ^18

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