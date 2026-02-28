---
type: chapter
book: Romans 
book_id: 45 
chapter: 1
verses: 32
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
## Chapter 1
[[people/Saul_2|Paul]], a servant of Jesus Christ, called to be an apostle, set apart for the Good News of [[people/YHVH|God]], ^1

which he promised before through his prophets in the holy Scriptures, ^2

concerning his [[people/YHVH|Son]], who was born of the seed of [[people/David|David]] according to the flesh, ^3

who was declared to be the [[people/YHVH|Son of God]] with power, according to the Spirit of holiness, by the resurrection from the dead, [[people/YHVH|Jesus Christ]] our [[people/YHVH|Lord]], ^4

through whom we received grace and apostleship, for obedience of faith among all the nations, for his name's sake; ^5

among whom you are also called to belong to [[people/YHVH|Jesus Christ]]; ^6

to all who are in Rome, beloved of [[people/YHVH|God]], called to be saints: Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^7

First, I thank my [[people/YHVH_2|God]] through [[people/YHVH|Jesus Christ]] for all of you, that your faith is proclaimed throughout the whole world. ^8

For [[people/YHVH_2|God]] is my witness, whom I serve in my spirit in the Good News of his [[people/YHVH|Son]], how unceasingly I make mention of you always in my prayers, ^9

requesting, if by any means now at last I may be prospered by the will of [[people/YHVH|God]] to come to you. ^10

For I long to see you, that I may impart to you some spiritual gift, to the end that you may be established; ^11

that is, that I with you may be encouraged in you, each of us by the other's faith, both yours and mine. ^12

Now I don't desire to have you unaware, brothers, that I often planned to come to you, and was hindered so far, that I might have some fruit among you also, even as among the rest of the Gentiles. ^13

I am debtor both to Greeks and to foreigners, both to the wise and to the foolish. ^14

So, as much as is in me, I am eager to preach the Good News to you also who are in Rome. ^15

For I am not ashamed of the Good News of Christ, for it is the power of [[people/YHVH|God]] for salvation for everyone who believes; for the Jew first, and also for the Greek. ^16

For in it is revealed [[people/YHVH|God]]'s righteousness from faith to faith. As it is written, "But the righteous shall live by faith."{Habakkuk 2:4} ^17

For the wrath of [[people/YHVH|God]] is revealed from heaven against all ungodliness and unrighteousness of men, who suppress the truth in unrighteousness, ^18

because that which is known of [[people/YHVH|God]] is revealed in them, for God revealed it to them. ^19

For the invisible things of him since the creation of the world are clearly seen, being perceived through the things that are made, even his everlasting power and divinity; that they may be without excuse. ^20

Because, knowing [[people/YHVH|God]], they didn't glorify him as God, neither gave thanks, but became vain in their reasoning, and their senseless heart was darkened. ^21

Professing themselves to be wise, they became fools, ^22

and traded the glory of the incorruptible [[people/YHVH|God]] for the likeness of an image of corruptible man, and of birds, and four-footed animals, and creeping things. ^23

Therefore [[people/YHVH|God]] also gave them up in the lusts of their hearts to uncleanness, that their bodies should be dishonored among themselves, ^24

who exchanged the truth of [[people/YHVH|God]] for a lie, and worshiped and served the creature rather than the [[people/YHVH|Creator]], who is blessed forever.  Amen. ^25

For this reason, [[people/YHVH|God]] gave them up to vile passions. For their women changed the natural function into that which is against nature. ^26

Likewise also the men, leaving the natural function of the woman, burned in their lust toward one another, men doing what is inappropriate with men, and receiving in themselves the due penalty of their error. ^27

Even as they refused to have [[people/YHVH|God]] in their knowledge, God gave them up to a reprobate mind, to do those things which are not fitting; ^28

being filled with all unrighteousness, sexual immorality, wickedness, covetousness, maliciousness; full of envy, murder, strife, deceit, evil habits, secret slanderers, ^29

backbiters, hateful to [[people/YHVH|God]], insolent, haughty, boastful, inventors of evil things, disobedient to parents, ^30

without understanding, covenant breakers, without natural affection, unforgiving, unmerciful; ^31

who, knowing the ordinance of [[people/YHVH|God]], that those who practice such things are worthy of death, not only do the same, but also approve of those who practice them. ^32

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