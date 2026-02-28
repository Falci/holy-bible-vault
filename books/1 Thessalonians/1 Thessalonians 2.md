---
type: chapter
book: 1 Thessalonians 
book_id: 52 
chapter: 2
verses: 20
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
## Chapter 2
For you yourselves know, brothers, our visit to you wasn't in vain, ^1

but having suffered before and been shamefully treated, as you know, at Philippi, we grew bold in our [[people/YHVH|God]] to tell you the Good News of God in much conflict. ^2

For our exhortation is not of error, nor of uncleanness, nor in deception. ^3

But even as we have been approved by [[people/YHVH|God]] to be entrusted with the Good News, so we speak; not as pleasing men, but God, who tests our hearts. ^4

For neither were we at any time found using words of flattery, as you know, nor a cloak of covetousness ([[people/YHVH|God]] is witness), ^5

nor seeking glory from men (neither from you nor from others), when we might have claimed authority as apostles of [[people/YHVH|Christ]]. ^6

But we were gentle among you, like a nursing mother cherishes her own children. ^7

Even so, affectionately longing for you, we were well pleased to impart to you, not the Good News of [[people/YHVH|God]] only, but also our own souls, because you had become very dear to us. ^8

For you remember, brothers, our labor and travail; for working night and day, that we might not burden any of you, we preached to you the Good News of [[people/YHVH|God]]. ^9

You are witnesses with [[people/YHVH|God]], how holy, righteously, and blamelessly we behaved ourselves toward you who believe. ^10

As you know, we exhorted, comforted, and implored every one of you, as a father does his own children, ^11

to the end that you should walk worthily of [[people/YHVH|God]], who calls you into his own Kingdom and glory. ^12

For this cause we also thank [[people/YHVH|God]] without ceasing, that, when you received from us the word of the message of God, you accepted it not as the word of men, but, as it is in truth, the word of God, which also works in you who believe. ^13

For you, brothers, became imitators of the assemblies of [[people/YHVH|God]] which are in Judea in [[people/YHVH|Christ Jesus]]; for you also suffered the same things from your own countrymen, even as they did from the Jews; ^14

who killed both the [[people/YHVH|Lord Jesus]] and their own prophets, and drove us out, and didn't please [[people/YHVH|God]], and are contrary to all men; ^15

forbidding us to speak to the Gentiles that they may be saved; to fill up their sins always.  But wrath has come on them to the uttermost. ^16

But we, brothers, being bereaved of you for a short season, in presence, not in heart, tried even harder to see your face with great desire, ^17

because we wanted to come to you--indeed, I, [[people/Saul_2|Paul]], once and again-- but [[people/Satan|Satan]] hindered us. ^18

For what is our hope, or joy, or crown of rejoicing? Isn't it even you, before our [[people/YHVH|Lord Jesus]]{TR adds "Christ"} at his coming? ^19

For you are our glory and our joy. ^20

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