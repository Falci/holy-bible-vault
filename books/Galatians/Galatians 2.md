---
type: chapter
book: Galatians 
book_id: 48 
chapter: 2
verses: 21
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
## Chapter 2
Then after a period of fourteen years I went up again to Jerusalem with [[people/Joseph_12|Barnabas]], taking [[people/Titus|Titus]] also with me. ^1

I went up by revelation, and I laid before them the Good News which I preach among the Gentiles, but privately before those who were respected, for fear that I might be running, or had run, in vain. ^2

But not even [[people/Titus|Titus]], who was with me, being a Greek, was compelled to be circumcised. ^3

This was because of the false brothers secretly brought in, who stole in to spy out our liberty which we have in [[people/YHVH|Christ Jesus]], that they might bring us into bondage; ^4

to whom we gave no place in the way of subjection, not for an hour, that the truth of the Good News might continue with you. ^5

But from those who were reputed to be important (whatever they were, it makes no difference to me; [[people/YHVH|God]] doesn't show partiality to man)--they, I say, who were respected imparted nothing to me, ^6

but to the contrary, when they saw that I had been entrusted with the Good News for the uncircumcision, even as [[people/Simon|Peter]] with the Good News for the circumcision ^7

(for he who appointed [[people/Simon|Peter]] to the apostleship of the circumcision appointed me also to the Gentiles); ^8

and when they perceived the grace that was given to me, [[people/James|James]] and [[people/Simon|Cephas]] and [[people/John_2|John]], they who were reputed to be pillars, gave to me and [[people/Joseph_12|Barnabas]] the right hand of fellowship, that we should go to the Gentiles, and they to the circumcision. ^9

They only asked us to remember the poor--which very thing I was also zealous to do. ^10

But when Peter came to Antioch, I resisted him to his face, because he stood condemned. ^11

For before some people came from [[people/James|James]], he ate with the Gentiles. But when they came, he drew back and separated himself, fearing those who were of the circumcision. ^12

And the rest of the Jews joined him in his hypocrisy; so that even [[people/Joseph_12|Barnabas]] was carried away with their hypocrisy. ^13

But when I saw that they didn't walk uprightly according to the truth of the Good News, I said to Peter before them all, "If you, being a Jew, live as the Gentiles do, and not as the Jews do, why do you compel the Gentiles to live as the Jews do? ^14

"We, being Jews by nature, and not Gentile sinners, ^15

yet knowing that a man is not justified by the works of the law but through faith in Jesus [[people/YHVH|Christ]], even we believed in [[people/YHVH|Christ Jesus]], that we might be justified by faith in Christ, and not by the works of the law, because no flesh will be justified by the works of the law. ^16

But if, while we sought to be justified in [[people/YHVH|Christ]], we ourselves also were found sinners, is Christ a servant of sin? Certainly not! ^17

For if I build up again those things which I destroyed, I prove myself a law-breaker. ^18

For I, through the law, died to the law, that I might live to [[people/YHVH|God]]. ^19

I have been crucified with [[people/YHVH|Christ]], and it is no longer I that live, but Christ living in me.  That life which I now live in the flesh, I live by faith in the [[people/YHVH|Son of God]], who loved me, and gave himself up for me. ^20

I don't make void the grace of [[people/YHVH|God]].  For if righteousness is through the law, then [[people/YHVH|Christ]] died for nothing!" ^21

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