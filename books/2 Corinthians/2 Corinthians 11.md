---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 11
verses: 33
---
# 2 Corinthians 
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
## Chapter 11
I wish that you would bear with me in a little foolishness, but indeed you do bear with me. ^1

For I am jealous over you with a godly jealousy. For I married you to one husband, that I might present you as a pure virgin to [[people/YHVH|Christ]]. ^2

But I am afraid that somehow, as the serpent deceived [[people/Eve|Eve]] in his craftiness, so your minds might be corrupted from the simplicity that is in [[people/YHVH|Christ]]. ^3

For if he who comes preaches another [[people/YHVH|Jesus]], whom we did not preach, or if you receive a different spirit, which you did not receive, or a different "good news", which you did not accept, you put up with that well enough. ^4

For I reckon that I am not at all behind the very best apostles. ^5

But though I am unskilled in speech, yet I am not unskilled in knowledge.  No, in every way we have been revealed to you in all things. ^6

Or did I commit a sin in humbling myself that you might be exalted, because I preached to you [[people/YHVH|God]]'s Good News free of charge? ^7

I robbed other assemblies, taking wages from them that I might serve you. ^8

When I was present with you and was in need, I wasn't a burden on anyone, for the brothers, when they came from Macedonia, supplied the measure of my need.  In everything I kept myself from being burdensome to you, and I will continue to do so. ^9

As the truth of [[people/YHVH|Christ]] is in me, no one will stop me from this boasting in the regions of Achaia. ^10

Why?  Because I don't love you?  [[people/YHVH|God]] knows. ^11

But what I do, that I will do, that I may cut off occasion from them that desire an occasion, that in which they boast, they may be found even as we. ^12

For such men are false apostles, deceitful workers, masquerading as [[people/YHVH|Christ]]'s apostles. ^13

And no wonder, for even [[people/Satan|Satan]] masquerades as an angel of light. ^14

It is no great thing therefore if his servants also masquerade as servants of righteousness, whose end will be according to their works. ^15

I say again, let no one think me foolish.  But if so, yet receive me as foolish, that I also may boast a little. ^16

That which I speak, I don't speak according to the [[people/YHVH|Lord]], but as in foolishness, in this confidence of boasting. ^17

Seeing that many boast after the flesh, I will also boast. ^18

For you bear with the foolish gladly, being wise. ^19

For you bear with a man, if he brings you into bondage, if he devours you, if he takes you captive, if he exalts himself, if he strikes you on the face. ^20

I speak by way of disparagement, as though we had been weak. Yet however any is bold (I speak in foolishness), I am bold also. ^21

Are they Hebrews?  So am I. Are they Israelites?  So am I. Are they the seed of [[people/Abram|Abraham]]?  So am I. ^22

Are they servants of [[people/YHVH|Christ]]?  (I speak as one beside himself) I am more so; in labors more abundantly, in prisons more abundantly, in stripes above measure, in deaths often. ^23

Five times from the Jews I received forty stripes minus one. ^24

Three times I was beaten with rods.  Once I was stoned. Three times I suffered shipwreck.  I have been a night and a day in the deep. ^25

I have been in travels often, perils of rivers, perils of robbers, perils from my countrymen, perils from the Gentiles, perils in the city, perils in the wilderness, perils in the sea, perils among false brothers; ^26

in labor and travail, in watchings often, in hunger and thirst, in fastings often, and in cold and nakedness. ^27

Besides those things that are outside, there is that which presses on me daily, anxiety for all the assemblies. ^28

Who is weak, and I am not weak?  Who is caused to stumble, and I don't burn with indignation? ^29

If I must boast, I will boast of the things that concern my weakness. ^30

The [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] of the [[people/YHVH|Lord Jesus]] Christ, he who is blessed forevermore, knows that I don't lie. ^31

In Damascus the governor under [[people/Aretas|Aretas]] the king guarded the city of the Damascenes desiring to arrest me. ^32

Through a window I was let down in a basket by the wall, and escaped his hands. ^33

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