---
type: chapter
book: Romans 
book_id: 45 
chapter: 14
verses: 23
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
## Chapter 14
Now accept one who is weak in faith, but not for disputes over opinions. ^1

One man has faith to eat all things, but he who is weak eats only vegetables. ^2

Don't let him who eats despise him who doesn't eat. Don't let him who doesn't eat judge him who eats, for [[people/YHVH|God]] has accepted him. ^3

Who are you who judge another's servant?  To his own lord he stands or falls.  Yes, he will be made to stand, for God has power to make him stand. ^4

One man esteems one day as more important.  Another esteems every day alike.  Let each man be fully assured in his own mind. ^5

He who observes the day, observes it to the [[people/YHVH|Lord]]; and he who does not observe the day, to the Lord he does not observe it. He who eats, eats to the Lord, for he gives [[people/YHVH|God]] thanks. He who doesn't eat, to the Lord he doesn't eat, and gives God thanks. ^6

For none of us lives to himself, and none dies to himself. ^7

For if we live, we live to the [[people/YHVH|Lord]].  Or if we die, we die to the Lord.  If therefore we live or die, we are the Lord's. ^8

For to this end [[people/YHVH|Christ]] died, rose, and lived again, that he might be [[people/YHVH|Lord]] of both the dead and the living. ^9

But you, why do you judge your brother?  Or you again, why do you despise your brother?  For we will all stand before the judgment seat of Christ. ^10

For it is written, "'As I live,' says the Lord, 'to me every knee will bow.  Every tongue will confess to [[people/YHVH|God]].'"{Isaiah 45:23} ^11

So then each one of us will give account of himself to [[people/YHVH|God]]. ^12

Therefore let's not judge one another any more, but judge this rather, that no man put a stumbling block in his brother's way, or an occasion for falling. ^13

I know, and am persuaded in the [[people/YHVH|Lord Jesus]], that nothing is unclean of itself; except that to him who considers anything to be unclean, to him it is unclean. ^14

Yet if because of food your brother is grieved, you walk no longer in love.  Don't destroy with your food him for whom [[people/YHVH|Christ]] died. ^15

Then don't let your good be slandered, ^16

for the Kingdom of [[people/YHVH|God]] is not eating and drinking, but righteousness, peace, and joy in the Holy Spirit. ^17

For he who serves [[people/YHVH|Christ]] in these things is acceptable to [[people/YHVH|God]] and approved by men. ^18

So then, let us follow after things which make for peace, and things by which we may build one another up. ^19

Don't overthrow [[people/YHVH|God]]'s work for food's sake.  All things indeed are clean, however it is evil for that man who creates a stumbling block by eating. ^20

It is good to not eat meat, drink wine, nor do anything by which your brother stumbles, is offended, or is made weak. ^21

Do you have faith?  Have it to yourself before [[people/YHVH|God]]. Happy is he who doesn't judge himself in that which he approves. ^22

But he who doubts is condemned if he eats, because it isn't of faith; and whatever is not of faith is sin. (14:24) Now to him who is able to establish you according to my Good News and the preaching of Jesus Christ, according to the revelation of the mystery which has been kept secret through long ages, (14:25) but now is revealed, and by the Scriptures of the prophets, according to the commandment of the eternal God, is made known for obedience of faith to all the nations; (14:26) to the only wise God, through Jesus Christ, to whom be the glory forever! Amen.{TR places verses 24-26 after Romans 16:24 as verses 25-27.} ^23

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