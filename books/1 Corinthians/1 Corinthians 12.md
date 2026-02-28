---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 12
verses: 31
---
# 1 Corinthians 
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
## Chapter 12
Now concerning spiritual things, brothers, I don't want you to be ignorant. ^1

You know that when you were heathen{or Gentiles}, you were led away to those mute idols, however you might be led. ^2

Therefore I make known to you that no man speaking by [[people/YHVH|God]]'s Spirit says, "[[people/YHVH|Jesus]] is accursed."  No one can say, "Jesus is [[people/YHVH|Lord]]," but by the Holy Spirit. ^3

Now there are various kinds of gifts, but the same Spirit. ^4

There are various kinds of service, and the same [[people/YHVH|Lord]]. ^5

There are various kinds of workings, but the same [[people/YHVH|God]], who works all things in all. ^6

But to each one is given the manifestation of the Spirit for the profit of all. ^7

For to one is given through the Spirit the word of wisdom, and to another the word of knowledge, according to the same Spirit; ^8

to another faith, by the same Spirit; and to another gifts of healings, by the same Spirit; ^9

and to another workings of miracles; and to another prophecy; and to another discerning of spirits; to another different kinds of languages; and to another the interpretation of languages. ^10

But the one and the same Spirit works all of these, distributing to each one separately as he desires. ^11

For as the body is one, and has many members, and all the members of the body, being many, are one body; so also is [[people/YHVH|Christ]]. ^12

For in one Spirit we were all baptized into one body, whether Jews or Greeks, whether bond or free; and were all given to drink into one Spirit. ^13

For the body is not one member, but many. ^14

If the foot would say, "Because I'm not the hand, I'm not part of the body," it is not therefore not part of the body. ^15

If the ear would say, "Because I'm not the eye, I'm not part of the body," it's not therefore not part of the body. ^16

If the whole body were an eye, where would the hearing be? If the whole were hearing, where would the smelling be? ^17

But now [[people/YHVH|God]] has set the members, each one of them, in the body, just as he desired. ^18

If they were all one member, where would the body be? ^19

But now they are many members, but one body. ^20

The eye can't tell the hand, "I have no need for you," or again the head to the feet, "I have no need for you." ^21

No, much rather, those members of the body which seem to be weaker are necessary. ^22

Those parts of the body which we think to be less honorable, on those we bestow more abundant honor; and our unpresentable parts have more abundant propriety; ^23

whereas our presentable parts have no such need. But [[people/YHVH|God]] composed the body together, giving more abundant honor to the inferior part, ^24

that there should be no division in the body, but that the members should have the same care for one another. ^25

When one member suffers, all the members suffer with it. Or when one member is honored, all the members rejoice with it. ^26

Now you are the body of [[people/YHVH|Christ]], and members individually. ^27

[[people/YHVH|God]] has set some in the assembly:  first apostles, second prophets, third teachers, then miracle workers, then gifts of healings, helps, governments, and various kinds of languages. ^28

Are all apostles?  Are all prophets?  Are all teachers? Are all miracle workers? ^29

Do all have gifts of healings?  Do all speak with various languages? Do all interpret? ^30

But earnestly desire the best gifts.  Moreover, I show a most excellent way to you. ^31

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