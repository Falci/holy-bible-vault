---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 9
verses: 27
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
## Chapter 9
Am I not free?  Am I not an apostle?  Haven't I seen [[people/YHVH|Jesus]] Christ, our [[people/YHVH|Lord]]?  Aren't you my work in the Lord? ^1

If to others I am not an apostle, yet at least I am to you; for you are the seal of my apostleship in the [[people/YHVH|Lord]]. ^2

My defense to those who examine me is this. ^3

Have we no right to eat and to drink? ^4

Have we no right to take along a wife who is a believer, even as the rest of the apostles, and the brothers of the [[people/YHVH|Lord]], and [[people/Simon|Cephas]]? ^5

Or have only [[people/Joseph_12|Barnabas]] and I no right to not work? ^6

What soldier ever serves at his own expense? Who plants a vineyard, and doesn't eat of its fruit? Or who feeds a flock, and doesn't drink from the flock's milk? ^7

Do I speak these things according to the ways of men? Or doesn't the law also say the same thing? ^8

For it is written in the law of [[people/Moses|Moses]], "You shall not muzzle an ox while it treads out the grain."{Deuteronomy 25:4} Is it for the oxen that [[people/YHVH|God]] cares, ^9

or does he say it assuredly for our sake?  Yes, it was written for our sake, because he who plows ought to plow in hope, and he who threshes in hope should partake of his hope. ^10

If we sowed to you spiritual things, is it a great thing if we reap your fleshly things? ^11

If others partake of this right over you, don't we yet more? Nevertheless we did not use this right, but we bear all things, that we may cause no hindrance to the Good News of [[people/YHVH|Christ]]. ^12

Don't you know that those who serve around sacred things eat from the things of the temple, and those who wait on the altar have their portion with the altar? ^13

Even so the [[people/YHVH|Lord]] ordained that those who proclaim the Good News should live from the Good News. ^14

But I have used none of these things, and I don't write these things that it may be done so in my case; for I would rather die, than that anyone should make my boasting void. ^15

For if I preach the Good News, I have nothing to boast about; for necessity is laid on me; but woe is to me, if I don't preach the Good News. ^16

For if I do this of my own will, I have a reward. But if not of my own will, I have a stewardship entrusted to me. ^17

What then is my reward?  That, when I preach the Good News, I may present the Good News of Christ without charge, so as not to abuse my authority in the Good News. ^18

For though I was free from all, I brought myself under bondage to all, that I might gain the more. ^19

To the Jews I became as a Jew, that I might gain Jews; to those who are under the law, as under the law, that I might gain those who are under the law; ^20

to those who are without law, as without law (not being without law toward [[people/YHVH|God]], but under law toward [[people/YHVH|Christ]]), that I might win those who are without law. ^21

To the weak I became as weak, that I might gain the weak. I have become all things to all men, that I may by all means save some. ^22

Now I do this for the sake of the Good News, that I may be a joint partaker of it. ^23

Don't you know that those who run in a race all run, but one receives the prize?  Run like that, that you may win. ^24

Every man who strives in the games exercises self-control in all things.  Now they do it to receive a corruptible crown, but we an incorruptible. ^25

I therefore run like that, as not uncertainly.  I fight like that, as not beating the air, ^26

but I beat my body and bring it into submission, lest by any means, after I have preached to others, I myself should be rejected. ^27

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