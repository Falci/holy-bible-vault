---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 5
verses: 21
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
## Chapter 5
For we know that if the earthly house of our tent is dissolved, we have a building from [[people/YHVH|God]], a house not made with hands, eternal, in the heavens. ^1

For most certainly in this we groan, longing to be clothed with our habitation which is from heaven; ^2

if so be that being clothed we will not be found naked. ^3

For indeed we who are in this tent do groan, being burdened; not that we desire to be unclothed, but that we desire to be clothed, that what is mortal may be swallowed up by life. ^4

Now he who made us for this very thing is [[people/YHVH|God]], who also gave to us the down payment of the Spirit. ^5

Therefore, we are always confident and know that while we are at home in the body, we are absent from the [[people/YHVH|Lord]]; ^6

for we walk by faith, not by sight. ^7

We are of good courage, I say, and are willing rather to be absent from the body, and to be at home with the [[people/YHVH|Lord]]. ^8

Therefore also we make it our aim, whether at home or absent, to be well pleasing to him. ^9

For we must all be revealed before the judgment seat of [[people/YHVH|Christ]]; that each one may receive the things in the body, according to what he has done, whether good or bad. ^10

Knowing therefore the fear of the [[people/YHVH|Lord]], we persuade men, but we are revealed to [[people/YHVH|God]]; and I hope that we are revealed also in your consciences. ^11

For we are not commending ourselves to you again, but speak as giving you occasion of boasting on our behalf, that you may have something to answer those who boast in appearance, and not in heart. ^12

For if we are beside ourselves, it is for [[people/YHVH|God]].  Or if we are of sober mind, it is for you. ^13

For the love of [[people/YHVH|Christ]] constrains us; because we judge thus, that one died for all, therefore all died. ^14

He died for all, that those who live should no longer live to themselves, but to him who for their sakes died and rose again. ^15

Therefore we know no one after the flesh from now on. Even though we have known [[people/YHVH|Christ]] after the flesh, yet now we know him so no more. ^16

Therefore if anyone is in [[people/YHVH|Christ]], he is a new creation. The old things have passed away.  Behold, all things have become new. ^17

But all things are of [[people/YHVH|God]], who reconciled us to himself through Jesus [[people/YHVH|Christ]], and gave to us the ministry of reconciliation; ^18

namely, that [[people/YHVH|God]] was in [[people/YHVH|Christ]] reconciling the world to himself, not reckoning to them their trespasses, and having committed to us the word of reconciliation. ^19

We are therefore ambassadors on behalf of [[people/YHVH|Christ]], as though [[people/YHVH|God]] were entreating by us.  We beg you on behalf of Christ, be reconciled to God. ^20

For him who knew no sin he made to be sin on our behalf; so that in him we might become the righteousness of [[people/YHVH|God]]. ^21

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