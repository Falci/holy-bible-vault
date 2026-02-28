---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 4
verses: 21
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
## Chapter 4
So let a man think of us as [[people/YHVH|Christ]]'s servants, and stewards of [[people/YHVH|God]]'s mysteries. ^1

Here, moreover, it is required of stewards, that they be found faithful. ^2

But with me it is a very small thing that I should be judged by you, or by man's judgment.  Yes, I don't judge my own self. ^3

For I know nothing against myself.  Yet I am not justified by this, but he who judges me is the [[people/YHVH|Lord]]. ^4

Therefore judge nothing before the time, until the [[people/YHVH|Lord]] comes, who will both bring to light the hidden things of darkness, and reveal the counsels of the hearts.  Then each man will get his praise from [[people/YHVH_2|God]]. ^5

Now these things, brothers, I have in a figure transferred to myself and [[people/Apollos|Apollos]] for your sakes, that in us you might learn not to think beyond the things which are written, that none of you be puffed up against one another. ^6

For who makes you different?  And what do you have that you didn't receive?  But if you did receive it, why do you boast as if you had not received it? ^7

You are already filled.  You have already become rich. You have come to reign without us.  Yes, and I wish that you did reign, that we also might reign with you. ^8

For, I think that [[people/YHVH|God]] has displayed us, the apostles, last of all, like men sentenced to death.  For we are made a spectacle to the world, both to angels and men. ^9

We are fools for [[people/YHVH|Christ]]'s sake, but you are wise in Christ. We are weak, but you are strong.  You have honor, but we have dishonor. ^10

Even to this present hour we hunger, thirst, are naked, are beaten, and have no certain dwelling place. ^11

We toil, working with our own hands.  When people curse us, we bless. Being persecuted, we endure. ^12

Being defamed, we entreat.  We are made as the filth of the world, the dirt wiped off by all, even until now. ^13

I don't write these things to shame you, but to admonish you as my beloved children. ^14

For though you have ten thousand tutors in [[people/YHVH|Christ]], yet not many fathers.  For in [[people/YHVH|Christ Jesus]], I became your father through the Good News. ^15

I beg you therefore, be imitators of me. ^16

Because of this I have sent [[people/Timothy|Timothy]] to you, who is my beloved and faithful child in the [[people/YHVH|Lord]], who will remind you of my ways which are in [[people/YHVH|Christ]], even as I teach everywhere in every assembly. ^17

Now some are puffed up, as though I were not coming to you. ^18

But I will come to you shortly, if the [[people/YHVH|Lord]] is willing. And I will know, not the word of those who are puffed up, but the power. ^19

For the Kingdom of [[people/YHVH|God]] is not in word, but in power. ^20

What do you want?  Shall I come to you with a rod, or in love and a spirit of gentleness? ^21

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