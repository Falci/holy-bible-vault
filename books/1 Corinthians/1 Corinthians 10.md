---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 10
verses: 33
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
## Chapter 10
Now I would not have you ignorant, brothers, that our fathers were all under the cloud, and all passed through the sea; ^1

and were all baptized into [[people/Moses|Moses]] in the cloud and in the sea; ^2

and all ate the same spiritual food; ^3

and all drank the same spiritual drink.  For they drank of a spiritual rock that followed them, and the rock was [[people/YHVH|Christ]]. ^4

However with most of them, [[people/YHVH|God]] was not well pleased, for they were overthrown in the wilderness. ^5

Now these things were our examples, to the intent we should not lust after evil things, as they also lusted. ^6

Neither be idolaters, as some of them were.  As it is written, "The people sat down to eat and drink, and rose up to play."{Exodus 32:6} ^7

Neither let us commit sexual immorality, as some of them committed, and in one day twenty-three thousand fell. ^8

Neither let us test the [[people/YHVH|Lord]], as some of them tested, and perished by the serpents. ^9

Neither grumble, as some of them also grumbled, and perished by the destroyer. ^10

Now all these things happened to them by way of example, and they were written for our admonition, on whom the ends of the ages have come. ^11

Therefore let him who thinks he stands be careful that he doesn't fall. ^12

No temptation has taken you except what is common to man. [[people/YHVH|God]] is faithful, who will not allow you to be tempted above what you are able, but will with the temptation also make the way of escape, that you may be able to endure it. ^13

Therefore, my beloved, flee from idolatry. ^14

I speak as to wise men.  Judge what I say. ^15

The cup of blessing which we bless, isn't it a communion of the blood of [[people/YHVH|Christ]]?  The bread which we break, isn't it a communion of the body of Christ? ^16

Because there is one loaf of bread, we, who are many, are one body; for we all partake of the one loaf of bread. ^17

Consider Israel according to the flesh.  Don't those who eat the sacrifices have communion with the altar? ^18

What am I saying then?  That a thing sacrificed to idols is anything, or that an idol is anything? ^19

But I say that the things which the Gentiles sacrifice, they sacrifice to demons, and not to [[people/YHVH|God]], and I don't desire that you would have communion with demons. ^20

You can't both drink the cup of the [[people/YHVH|Lord]] and the cup of demons. You can't both partake of the table of the Lord, and of the table of demons. ^21

Or do we provoke the [[people/YHVH|Lord]] to jealousy?  Are we stronger than he? ^22

"All things are lawful for me," but not all things are profitable. "All things are lawful for me," but not all things build up. ^23

Let no one seek his own, but each one his neighbor's good. ^24

Whatever is sold in the butcher shop, eat, asking no question for the sake of conscience, ^25

for "the earth is the Lord's, and its fullness."{Psalm 24:1} ^26

But if one of those who don't believe invites you to a meal, and you are inclined to go, eat whatever is set before you, asking no questions for the sake of conscience. ^27

But if anyone says to you, "This was offered to idols," don't eat it for the sake of the one who told you, and for the sake of conscience.  For "the earth is the Lord's, and all its fullness." ^28

Conscience, I say, not your own, but the other's conscience. For why is my liberty judged by another conscience? ^29

If I partake with thankfulness, why am I denounced for that for which I give thanks? ^30

Whether therefore you eat, or drink, or whatever you do, do all to the glory of [[people/YHVH|God]]. ^31

Give no occasions for stumbling, either to Jews, or to Greeks, or to the assembly of [[people/YHVH|God]]; ^32

even as I also please all men in all things, not seeking my own profit, but the profit of the many, that they may be saved. ^33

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