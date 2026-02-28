---
type: chapter
book: Romans 
book_id: 45 
chapter: 4
verses: 25
---
# Romans 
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
What then will we say that [[people/Abram|Abraham]], our forefather, has found according to the flesh? ^1

For if [[people/Abram|Abraham]] was justified by works, he has something to boast about, but not toward [[people/YHVH|God]]. ^2

For what does the Scripture say?  "[[people/Abram|Abraham]] believed [[people/YHVH|God]], and it was accounted to him for righteousness."{Genesis 15:6} ^3

Now to him who works, the reward is not counted as grace, but as debt. ^4

But to him who doesn't work, but believes in him who justifies the ungodly, his faith is accounted for righteousness. ^5

Even as [[people/David|David]] also pronounces blessing on the man to whom [[people/YHVH|God]] counts righteousness apart from works, ^6

"Blessed are they whose iniquities are forgiven, whose sins are covered. ^7

Blessed is the man whom the Lord will by no means charge with sin."{Psalm 32:1-2} ^8

Is this blessing then pronounced on the circumcised, or on the uncircumcised also?  For we say that faith was accounted to [[people/Abram|Abraham]] for righteousness. ^9

How then was it counted?  When he was in circumcision, or in uncircumcision?  Not in circumcision, but in uncircumcision. ^10

He received the sign of circumcision, a seal of the righteousness of the faith which he had while he was in uncircumcision, that he might be the father of all those who believe, though they be in uncircumcision, that righteousness might also be accounted to them. ^11

The father of circumcision to those who not only are of the circumcision, but who also walk in the steps of that faith of our father [[people/Abram|Abraham]], which he had in uncircumcision. ^12

For the promise to [[people/Abram|Abraham]] and to his seed that he should be heir of the world wasn't through the law, but through the righteousness of faith. ^13

For if those who are of the law are heirs, faith is made void, and the promise is made of no effect. ^14

For the law works wrath, for where there is no law, neither is there disobedience. ^15

For this cause it is of faith, that it may be according to grace, to the end that the promise may be sure to all the seed, not to that only which is of the law, but to that also which is of the faith of [[people/Abram|Abraham]], who is the father of us all. ^16

As it is written, "I have made you a father of many nations."{Genesis 17:5} This is in the presence of him whom he believed: [[people/YHVH|God]], who gives life to the dead, and calls the things that are not, as though they were. ^17

Who in hope believed against hope, to the end that he might become a father of many nations, according to that which had been spoken, "So will your seed be."{Genesis 15:5} ^18

Without being weakened in faith, he didn't consider his own body, already having been worn out, (he being about a hundred years old), and the deadness of [[people/Sarai|Sarah]]'s womb. ^19

Yet, looking to the promise of [[people/YHVH|God]], he didn't waver through unbelief, but grew strong through faith, giving glory to God, ^20

and being fully assured that what he had promised, he was able also to perform. ^21

Therefore it also was "reckoned to him for righteousness."{Genesis 15:6} ^22

Now it was not written that it was accounted to him for his sake alone, ^23

but for our sake also, to whom it will be accounted, who believe in him who raised Jesus, our Lord, from the dead, ^24

who was delivered up for our trespasses, and was raised for our justification. ^25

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