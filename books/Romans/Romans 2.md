---
type: chapter
book: Romans 
book_id: 45 
chapter: 2
verses: 29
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
## Chapter 2
Therefore you are without excuse, O man, whoever you are who judge. For in that which you judge another, you condemn yourself. For you who judge practice the same things. ^1

We know that the judgment of [[people/YHVH|God]] is according to truth against those who practice such things. ^2

Do you think this, O man who judges those who practice such things, and do the same, that you will escape the judgment of [[people/YHVH|God]]? ^3

Or do you despise the riches of his goodness, forbearance, and patience, not knowing that the goodness of [[people/YHVH|God]] leads you to repentance? ^4

But according to your hardness and unrepentant heart you are treasuring up for yourself wrath in the day of wrath, revelation, and of the righteous judgment of [[people/YHVH|God]]; ^5

who "will pay back to everyone according to their works:"{Psalm 62:12; Proverbs 24:12} ^6

to those who by patience in well-doing seek for glory, honor, and incorruptibility, eternal life; ^7

but to those who are self-seeking, and don't obey the truth, but obey unrighteousness, will be wrath and indignation, ^8

oppression and anguish, on every soul of man who works evil, to the Jew first, and also to the Greek. ^9

But glory, honor, and peace go to every man who works good, to the Jew first, and also to the Greek. ^10

For there is no partiality with [[people/YHVH|God]]. ^11

For as many as have sinned without law will also perish without the law.  As many as have sinned under the law will be judged by the law. ^12

For it isn't the hearers of the law who are righteous before [[people/YHVH|God]], but the doers of the law will be justified ^13

(for when Gentiles who don't have the law do by nature the things of the law, these, not having the law, are a law to themselves, ^14

in that they show the work of the law written in their hearts, their conscience testifying with them, and their thoughts among themselves accusing or else excusing them) ^15

in the day when [[people/YHVH|God]] will judge the secrets of men, according to my Good News, by Jesus Christ. ^16

Indeed you bear the name of a Jew, and rest on the law, and glory in [[people/YHVH|God]], ^17

and know his will, and approve the things that are excellent, being instructed out of the law, ^18

and are confident that you yourself are a guide of the blind, a light to those who are in darkness, ^19

a corrector of the foolish, a teacher of babies, having in the law the form of knowledge and of the truth. ^20

You therefore who teach another, don't you teach yourself? You who preach that a man shouldn't steal, do you steal? ^21

You who say a man shouldn't commit adultery.  Do you commit adultery? You who abhor idols, do you rob temples? ^22

You who glory in the law, through your disobedience of the law do you dishonor [[people/YHVH|God]]? ^23

For "the name of [[people/YHVH|God]] is blasphemed among the Gentiles because of you,"{Isaiah 52:5; Ezekiel 36:22} just as it is written. ^24

For circumcision indeed profits, if you are a doer of the law, but if you are a transgressor of the law, your circumcision has become uncircumcision. ^25

If therefore the uncircumcised keep the ordinances of the law, won't his uncircumcision be accounted as circumcision? ^26

Won't the uncircumcision which is by nature, if it fulfills the law, judge you, who with the letter and circumcision are a transgressor of the law? ^27

For he is not a Jew who is one outwardly, neither is that circumcision which is outward in the flesh; ^28

but he is a Jew who is one inwardly, and circumcision is that of the heart, in the spirit not in the letter; whose praise is not from men, but from [[people/YHVH|God]]. ^29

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