---
type: chapter
book: Philippians 
book_id: 50 
chapter: 1
verses: 30
---
# Philippians 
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
[[people/Saul_2|Paul]] and [[people/Timothy|Timothy]], servants of Jesus Christ; To all the saints in [[people/YHVH|Christ Jesus]] who are at Philippi, with the overseers{or, superintendents, or bishops} and servants{Or, deacons}: ^1

Grace to you, and peace from God, our Father, and the [[people/YHVH|Lord Jesus Christ]]. ^2

I thank my [[people/YHVH|God]] whenever I remember you, ^3

always in every request of mine on behalf of you all making my requests with joy, ^4

for your partnership{The word translated "partnership" (koinonia) also means "fellowship" and "sharing."} in furtherance of the Good News from the first day until now; ^5

being confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ. ^6

It is even right for me to think this way on behalf of all of you, because I have you in my heart, because, both in my bonds and in the defense and confirmation of the Good News, you all are partakers with me of grace. ^7

For [[people/YHVH|God]] is my witness, how I long after all of you in the tender mercies of [[people/YHVH|Christ Jesus]]. ^8

This I pray, that your love may abound yet more and more in knowledge and all discernment; ^9

so that you may approve the things that are excellent; that you may be sincere and without offense to the day of [[people/YHVH|Christ]]; ^10

being filled with the fruits of righteousness, which are through [[people/YHVH|Jesus Christ]], to the glory and praise of [[people/YHVH|God]]. ^11

Now I desire to have you know, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} that the things which happened to me have turned out rather to the progress of the Good News; ^12

so that it became evident to the whole praetorian guard, and to all the rest, that my bonds are in [[people/YHVH|Christ]]; ^13

and that most of the brothers in the [[people/YHVH|Lord]], being confident through my bonds, are more abundantly bold to speak the word of [[people/YHVH|God]] without fear. ^14

Some indeed preach [[people/YHVH|Christ]] even out of envy and strife, and some also out of good will. ^15

The former insincerely preach Christ from selfish ambition, thinking that they add affliction to my chains; ^16

but the latter out of love, knowing that I am appointed for the defense of the Good News. ^17

What does it matter?  Only that in every way, whether in pretense or in truth, [[people/YHVH|Christ]] is proclaimed. I rejoice in this, yes, and will rejoice. ^18

For I know that this will turn out to my salvation, through your supplication and the supply of the Spirit of [[people/YHVH|Jesus Christ]], ^19

according to my earnest expectation and hope, that I will in no way be disappointed, but with all boldness, as always, now also [[people/YHVH|Christ]] will be magnified in my body, whether by life, or by death. ^20

For to me to live is [[people/YHVH|Christ]], and to die is gain. ^21

But if I live on in the flesh, this will bring fruit from my work; yet I don't make known what I will choose. ^22

But I am in a dilemma between the two, having the desire to depart and be with [[people/YHVH|Christ]], which is far better. ^23

Yet, to remain in the flesh is more needful for your sake. ^24

Having this confidence, I know that I will remain, yes, and remain with you all, for your progress and joy in the faith, ^25

that your rejoicing may abound in [[people/YHVH|Christ Jesus]] in me through my presence with you again. ^26

Only let your manner of life be worthy of the Good News of [[people/YHVH|Christ]], that, whether I come and see you or am absent, I may hear of your state, that you stand firm in one spirit, with one soul striving for the faith of the Good News; ^27

and in nothing frightened by the adversaries, which is for them a proof of destruction, but to you of salvation, and that from [[people/YHVH|God]]. ^28

Because it has been granted to you on behalf of [[people/YHVH|Christ]], not only to believe in him, but also to suffer on his behalf, ^29

having the same conflict which you saw in me, and now hear is in me. ^30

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