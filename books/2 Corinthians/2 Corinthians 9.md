---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 9
verses: 15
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
## Chapter 9
It is indeed unnecessary for me to write to you concerning the service to the saints, ^1

for I know your readiness, of which I boast on your behalf to them of Macedonia, that Achaia has been prepared for a year past. Your zeal has stirred up very many of them. ^2

But I have sent the brothers that our boasting on your behalf may not be in vain in this respect, that, just as I said, you may be prepared, ^3

so that I won't by any means, if there come with me any of Macedonia and find you unprepared, we (to say nothing of you) should be disappointed in this confident boasting. ^4

I thought it necessary therefore to entreat the brothers that they would go before to you, and arrange ahead of time the generous gift that you promised before, that the same might be ready as a matter of generosity, and not of greediness. ^5

Remember this:  he who sows sparingly will also reap sparingly. He who sows bountifully will also reap bountifully. ^6

Let each man give according as he has determined in his heart; not grudgingly, or under compulsion; for [[people/YHVH|God]] loves a cheerful giver. ^7

And [[people/YHVH|God]] is able to make all grace abound to you, that you, always having all sufficiency in everything, may abound to every good work. ^8

As it is written, "He has scattered abroad, he has given to the poor. His righteousness remains forever."{Psalm 112:9} ^9

Now may he who supplies seed to the sower and bread for food, supply and multiply your seed for sowing, and increase the fruits of your righteousness; ^10

you being enriched in everything to all liberality, which works through us thanksgiving to [[people/YHVH|God]]. ^11

For this service of giving that you perform not only makes up for lack among the saints, but abounds also through many givings of thanks to [[people/YHVH|God]]; ^12

seeing that through the proof given by this service, they glorify [[people/YHVH|God]] for the obedience of your confession to the Good News of [[people/YHVH|Christ]], and for the liberality of your contribution to them and to all; ^13

while they themselves also, with supplication on your behalf, yearn for you by reason of the exceeding grace of [[people/YHVH|God]] in you. ^14

Now thanks be to [[people/YHVH|God]] for his unspeakable gift! ^15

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