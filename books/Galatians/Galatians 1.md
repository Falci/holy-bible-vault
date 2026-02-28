---
type: chapter
book: Galatians 
book_id: 48 
chapter: 1
verses: 24
---
# Galatians 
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
[[people/Saul_2|Paul]], an apostle (not from men, neither through man, but through [[people/YHVH|Jesus Christ]], and God the Father, who raised him from the dead), ^1

and all the brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} who are with me, to the assemblies of Galatia: ^2

Grace to you and peace from God the Father, and our [[people/YHVH|Lord Jesus Christ]], ^3

who gave himself for our sins, that he might deliver us out of this present evil age, according to the will of our [[people/YHVH_2|God]] and [[people/YHVH_2|Father]]-- ^4

to whom be the glory forever and ever.  Amen. ^5

I marvel that you are so quickly deserting him who called you in the grace of [[people/YHVH|Christ]] to a different "good news"; ^6

and there isn't another "good news."  Only there are some who trouble you, and want to pervert the Good News of [[people/YHVH|Christ]]. ^7

But even though we, or an angel from heaven, should preach to you any "good news" other than that which we preached to you, let him be cursed. ^8

As we have said before, so I now say again:  if any man preaches to you any "good news" other than that which you received, let him be cursed. ^9

For am I now seeking the favor of men, or of [[people/YHVH|God]]?  Or am I striving to please men?  For if I were still pleasing men, I wouldn't be a servant of [[people/YHVH|Christ]]. ^10

But I make known to you, brothers, concerning the Good News which was preached by me, that it is not according to man. ^11

For neither did I receive it from man, nor was I taught it, but it came to me through revelation of [[people/YHVH|Jesus Christ]]. ^12

For you have heard of my way of living in time past in the Jews' religion, how that beyond measure I persecuted the assembly of [[people/YHVH|God]], and ravaged it. ^13

I advanced in the Jews' religion beyond many of my own age among my countrymen, being more exceedingly zealous for the traditions of my fathers. ^14

But when it was the good pleasure of [[people/YHVH_2|God]], who separated me from my mother's womb, and called me through his grace, ^15

to reveal his [[people/YHVH|Son]] in me, that I might preach him among the Gentiles, I didn't immediately confer with flesh and blood, ^16

nor did I go up to Jerusalem to those who were apostles before me, but I went away into Arabia.  Then I returned to Damascus. ^17

Then after three years I went up to Jerusalem to visit Peter, and stayed with him fifteen days. ^18

But of the other apostles I saw no one, except [[people/James|James]], the Lord's brother. ^19

Now about the things which I write to you, behold, before [[people/YHVH|God]], I'm not lying. ^20

Then I came to the regions of Syria and Cilicia. ^21

I was still unknown by face to the assemblies of Judea which were in [[people/YHVH|Christ]], ^22

but they only heard:  "He who once persecuted us now preaches the faith that he once tried to destroy." ^23

And they glorified [[people/YHVH|God]] in me. ^24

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