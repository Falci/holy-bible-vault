---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 11
verses: 34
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
## Chapter 11
Be imitators of me, even as I also am of [[people/YHVH|Christ]]. ^1

Now I praise you, brothers, that you remember me in all things, and hold firm the traditions, even as I delivered them to you. ^2

But I would have you know that the head of every man is [[people/YHVH|Christ]], and the head of the woman is the man, and the head of Christ is [[people/YHVH_2|God]]. ^3

Every man praying or prophesying, having his head covered, dishonors his head. ^4

But every woman praying or prophesying with her head unveiled dishonors her head.  For it is one and the same thing as if she were shaved. ^5

For if a woman is not covered, let her also be shorn. But if it is shameful for a woman to be shorn or shaved, let her be covered. ^6

For a man indeed ought not to have his head covered, because he is the image and glory of [[people/YHVH|God]], but the woman is the glory of the man. ^7

For man is not from woman, but woman from man; ^8

for neither was man created for the woman, but woman for the man. ^9

For this cause the woman ought to have authority on her head, because of the angels. ^10

Nevertheless, neither is the woman independent of the man, nor the man independent of the woman, in the [[people/YHVH|Lord]]. ^11

For as woman came from man, so a man also comes through a woman; but all things are from [[people/YHVH|God]]. ^12

Judge for yourselves.  Is it appropriate that a woman pray to [[people/YHVH|God]] unveiled? ^13

Doesn't even nature itself teach you that if a man has long hair, it is a dishonor to him? ^14

But if a woman has long hair, it is a glory to her, for her hair is given to her for a covering. ^15

But if any man seems to be contentious, we have no such custom, neither do [[people/YHVH|God]]'s assemblies. ^16

But in giving you this command, I don't praise you, that you come together not for the better but for the worse. ^17

For first of all, when you come together in the assembly, I hear that divisions exist among you, and I partly believe it. ^18

For there also must be factions among you, that those who are approved may be revealed among you. ^19

When therefore you assemble yourselves together, it is not the [[people/YHVH|Lord]]'s supper that you eat. ^20

For in your eating each one takes his own supper first. One is hungry, and another is drunken. ^21

What, don't you have houses to eat and to drink in? Or do you despise [[people/YHVH|God]]'s assembly, and put them to shame who don't have?  What shall I tell you?  Shall I praise you? In this I don't praise you. ^22

For I received from the [[people/YHVH|Lord]] that which also I delivered to you, that the [[people/YHVH|Lord Jesus]] on the night in which he was betrayed took bread. ^23

When he had given thanks, he broke it, and said, "Take, eat. This is my body, which is broken for you.  Do this in memory of me." ^24

In the same way he also took the cup, after supper, saying, "This cup is the new covenant in my blood. Do this, as often as you drink, in memory of me." ^25

For as often as you eat this bread and drink this cup, you proclaim the [[people/YHVH|Lord]]'s death until he comes. ^26

Therefore whoever eats this bread or drinks the [[people/YHVH|Lord]]'s cup in a manner unworthy of the Lord will be guilty of the body and the blood of the Lord. ^27

But let a man examine himself, and so let him eat of the bread, and drink of the cup. ^28

For he who eats and drinks in an unworthy manner eats and drinks judgment to himself, if he doesn't discern the Lord's body. ^29

For this cause many among you are weak and sickly, and not a few sleep. ^30

For if we discerned ourselves, we wouldn't be judged. ^31

But when we are judged, we are punished by the [[people/YHVH|Lord]], that we may not be condemned with the world. ^32

Therefore, my brothers, when you come together to eat, wait one for another. ^33

But if anyone is hungry, let him eat at home, lest your coming together be for judgment.  The rest I will set in order whenever I come. ^34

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