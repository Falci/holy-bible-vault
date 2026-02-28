---
type: chapter
book: Galatians 
book_id: 48 
chapter: 3
verses: 29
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
## Chapter 3
Foolish Galatians, who has bewitched you not to obey the truth, before whose eyes [[people/YHVH|Jesus Christ]] was openly set forth among you as crucified? ^1

I just want to learn this from you.  Did you receive the Spirit by the works of the law, or by hearing of faith? ^2

Are you so foolish?  Having begun in the Spirit, are you now completed in the flesh? ^3

Did you suffer so many things in vain, if it is indeed in vain? ^4

He therefore who supplies the Spirit to you, and works miracles among you, does he do it by the works of the law, or by hearing of faith? ^5

Even as [[people/Abram|Abraham]] "believed [[people/YHVH|God]], and it was counted to him for righteousness." ^6

Know therefore that those who are of faith, the same are children of [[people/Abram|Abraham]]. ^7

The Scripture, foreseeing that [[people/YHVH|God]] would justify the Gentiles by faith, preached the Good News beforehand to [[people/Abram|Abraham]], saying, "In you all the nations will be blessed."{Genesis 12:3; 18:18; 22:18} ^8

So then, those who are of faith are blessed with the faithful [[people/Abram|Abraham]]. ^9

For as many as are of the works of the law are under a curse. For it is written, "Cursed is everyone who doesn't continue in all things that are written in the book of the law, to do them."{Deuteronomy 27:26} ^10

Now that no man is justified by the law before [[people/YHVH|God]] is evident, for, "The righteous will live by faith."{Habakkuk 2:4} ^11

The law is not of faith, but, "The man who does them will live by them."{Leviticus 18:5} ^12

[[people/YHVH|Christ]] redeemed us from the curse of the law, having become a curse for us.  For it is written, "Cursed is everyone who hangs on a tree,"{Deuteronomy 21:23} ^13

that the blessing of [[people/Abram|Abraham]] might come on the Gentiles through [[people/YHVH|Christ Jesus]]; that we might receive the promise of the Spirit through faith. ^14

Brothers, speaking of human terms, though it is only a man's covenant, yet when it has been confirmed, no one makes it void, or adds to it. ^15

Now the promises were spoken to [[people/Abram|Abraham]] and to his seed. He doesn't say, "To seeds," as of many, but as of one, "To your seed,"{Genesis 12:7; 13:15; 24:7} which is [[people/YHVH|Christ]]. ^16

Now I say this.  A covenant confirmed beforehand by [[people/YHVH|God]] in Christ, the law, which came four hundred thirty years after, does not annul, so as to make the promise of no effect. ^17

For if the inheritance is of the law, it is no more of promise; but [[people/YHVH|God]] has granted it to [[people/Abram|Abraham]] by promise. ^18

What then is the law?  It was added because of transgressions, until the seed should come to whom the promise has been made. It was ordained through angels by the hand of a mediator. ^19

Now a mediator is not between one, but [[people/YHVH|God]] is one. ^20

Is the law then against the promises of [[people/YHVH|God]]?  Certainly not! For if there had been a law given which could make alive, most certainly righteousness would have been of the law. ^21

But the Scriptures imprisoned all things under sin, that the promise by faith in [[people/YHVH|Jesus Christ]] might be given to those who believe. ^22

But before faith came, we were kept in custody under the law, confined for the faith which should afterwards be revealed. ^23

So that the law has become our tutor to bring us to [[people/YHVH|Christ]], that we might be justified by faith. ^24

But now that faith has come, we are no longer under a tutor. ^25

For you are all children of [[people/YHVH|God]], through faith in [[people/YHVH|Christ Jesus]]. ^26

For as many of you as were baptized into [[people/YHVH|Christ]] have put on Christ. ^27

There is neither Jew nor Greek, there is neither slave nor free man, there is neither male nor female; for you are all one in [[people/YHVH|Christ Jesus]]. ^28

If you are [[people/YHVH|Christ]]'s, then you are [[people/Abram|Abraham]]'s seed and heirs according to promise. ^29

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