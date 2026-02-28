---
type: chapter
book: Galatians 
book_id: 48 
chapter: 4
verses: 31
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
## Chapter 4
But I say that so long as the heir is a child, he is no different from a bondservant, though he is lord of all; ^1

but is under guardians and stewards until the day appointed by the father. ^2

So we also, when we were children, were held in bondage under the elemental principles of the world. ^3

But when the fullness of the time came, [[people/YHVH_2|God]] sent out his [[people/YHVH|Son]], born to a woman, born under the law, ^4

that he might redeem those who were under the law, that we might receive the adoption of children. ^5

And because you are children, [[people/YHVH_2|God]] sent out the Spirit of his [[people/YHVH|Son]] into your hearts, crying, "Abba,{Abba is a Greek spelling for the Aramaic word for "Father" or "Daddy" used in a familiar, respectful, and loving way.} Father!" ^6

So you are no longer a bondservant, but a son; and if a son, then an heir of [[people/YHVH|God]] through Christ. ^7

However at that time, not knowing [[people/YHVH|God]], you were in bondage to those who by nature are not gods. ^8

But now that you have come to know [[people/YHVH|God]], or rather to be known by God, why do you turn back again to the weak and miserable elemental principles, to which you desire to be in bondage all over again? ^9

You observe days, months, seasons, and years. ^10

I am afraid for you, that I might have wasted my labor for you. ^11

I beg you, brothers, become as I am, for I also have become as you are.  You did me no wrong, ^12

but you know that because of weakness of the flesh I preached the Good News to you the first time. ^13

That which was a temptation to you in my flesh, you didn't despise nor reject; but you received me as an angel of [[people/YHVH|God]], even as [[people/YHVH|Christ Jesus]]. ^14

What was the blessing you enjoyed?  For I testify to you that, if possible, you would have plucked out your eyes and given them to me. ^15

So then, have I become your enemy by telling you the truth? ^16

They zealously seek you in no good way.  No, they desire to alienate you, that you may seek them. ^17

But it is always good to be zealous in a good cause, and not only when I am present with you. ^18

My little children, of whom I am again in travail until [[people/YHVH|Christ]] is formed in you-- ^19

but I could wish to be present with you now, and to change my tone, for I am perplexed about you. ^20

Tell me, you that desire to be under the law, don't you listen to the law? ^21

For it is written that [[people/Abram|Abraham]] had two sons, one by the handmaid, and one by the free woman. ^22

However, the son by the handmaid was born according to the flesh, but the son by the free woman was born through promise. ^23

These things contain an allegory, for these are two covenants. One is from Mount Sinai, bearing children to bondage, which is [[people/Hagar|Hagar]]. ^24

For this [[people/Hagar|Hagar]] is Mount Sinai in Arabia, and answers to the Jerusalem that exists now, for she is in bondage with her children. ^25

But the Jerusalem that is above is free, which is the mother of us all. ^26

For it is written, "Rejoice, you barren who don't bear. Break forth and shout, you that don't travail. For more are the children of the desolate than of her who has a husband."{Isaiah 54:1} ^27

Now we, brothers, as Isaac was, are children of promise. ^28

But as then, he who was born according to the flesh persecuted him who was born according to the Spirit, so also it is now. ^29

However what does the Scripture say?  "Throw out the handmaid and her son, for the son of the handmaid will not inherit with the son of the free woman."{Genesis 21:10} ^30

So then, brothers, we are not children of a handmaid, but of the free woman. ^31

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