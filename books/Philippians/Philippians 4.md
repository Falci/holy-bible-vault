---
type: chapter
book: Philippians 
book_id: 50 
chapter: 4
verses: 23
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
## Chapter 4
Therefore, my brothers, beloved and longed for, my joy and crown, so stand firm in the [[people/YHVH|Lord]], my beloved. ^1

I exhort [[people/Euodia|Euodia]], and I exhort [[people/Syntyche|Syntyche]], to think the same way in the Lord. ^2

Yes, I beg you also, true yokefellow, help these women, for they labored with me in the Good News, with [[people/Clement|Clement]] also, and the rest of my fellow workers, whose names are in the book of life. ^3

Rejoice in the [[people/YHVH|Lord]] always!  Again I will say, Rejoice! ^4

Let your gentleness be known to all men.  The [[people/YHVH|Lord]] is at hand. ^5

In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to [[people/YHVH|God]]. ^6

And the peace of [[people/YHVH|God]], which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus. ^7

Finally, brothers, whatever things are true, whatever things are honorable, whatever things are just, whatever things are pure, whatever things are lovely, whatever things are of good report; if there is any virtue, and if there is any praise, think about these things. ^8

The things which you learned, received, heard, and saw in me: do these things, and the [[people/YHVH|God]] of peace will be with you. ^9

But I rejoice in the [[people/YHVH|Lord]] greatly, that now at length you have revived your thought for me; in which you did indeed take thought, but you lacked opportunity. ^10

Not that I speak in respect to lack, for I have learned in whatever state I am, to be content in it. ^11

I know how to be humbled, and I know also how to abound. In everything and in all things I have learned the secret both to be filled and to be hungry, both to abound and to be in need. ^12

I can do all things through Christ, who strengthens me. ^13

However you did well that you shared in my affliction. ^14

You yourselves also know, you Philippians, that in the beginning of the Good News, when I departed from Macedonia, no assembly shared with me in the matter of giving and receiving but you only. ^15

For even in Thessalonica you sent once and again to my need. ^16

Not that I seek for the gift, but I seek for the fruit that increases to your account. ^17

But I have all things, and abound.  I am filled, having received from [[people/Epaphroditus|Epaphroditus]] the things that came from you, a sweet-smelling fragrance, an acceptable and well-pleasing sacrifice to God. ^18

My [[people/YHVH|God]] will supply every need of yours according to his riches in glory in [[people/YHVH|Christ Jesus]]. ^19

Now to our [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] be the glory forever and ever!  Amen. ^20

Greet every saint in [[people/YHVH|Christ Jesus]].  The brothers who are with me greet you. ^21

All the saints greet you, especially those who are of [[people/Caesar_2|Caesar]]'s household. ^22

The grace of the [[people/YHVH|Lord Jesus Christ]] be with you all.  Amen. ^23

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