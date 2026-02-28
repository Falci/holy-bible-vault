---
type: chapter
book: 1 Peter 
book_id: 60 
chapter: 4
verses: 19
---
# 1 Peter 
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
Forasmuch then as [[people/YHVH|Christ]] suffered for us in the flesh, arm yourselves also with the same mind; for he who has suffered in the flesh has ceased from sin; ^1

that you no longer should live the rest of your time in the flesh for the lusts of men, but for the will of God. ^2

For we have spent enough of our past time doing the desire of the Gentiles, and having walked in lewdness, lusts, drunken binges, orgies, carousings, and abominable idolatries. ^3

They think it is strange that you don't run with them into the same excess of riot, blaspheming: ^4

who will give account to him who is ready to judge the living and the dead. ^5

For to this end the Good News was preached even to the dead, that they might be judged indeed as men in the flesh, but live as to [[people/YHVH|God]] in the spirit. ^6

But the end of all things is near.  Therefore be of sound mind, self-controlled, and sober in prayer. ^7

And above all things be earnest in your love among yourselves, for love covers a multitude of sins. ^8

Be hospitable to one another without grumbling. ^9

As each has received a gift, employ it in serving one another, as good managers of the grace of [[people/YHVH|God]] in its various forms. ^10

If anyone speaks, let it be as it were the very words of [[people/YHVH|God]]. If anyone serves, let it be as of the strength which God supplies, that in all things God may be glorified through [[people/YHVH|Jesus Christ]], to whom belong the glory and the dominion forever and ever.  Amen. ^11

Beloved, don't be astonished at the fiery trial which has come upon you, to test you, as though a strange thing happened to you. ^12

But because you are partakers of [[people/YHVH|Christ]]'s sufferings, rejoice; that at the revelation of his glory you also may rejoice with exceeding joy. ^13

If you are insulted for the name of [[people/YHVH|Christ]], you are blessed; because the Spirit of glory and of [[people/YHVH|God]] rests on you. On their part he is blasphemed, but on your part he is glorified. ^14

For let none of you suffer as a murderer, or a thief, or an evil doer, or a meddler in other men's matters. ^15

But if one of you suffers for being a Christian, let him not be ashamed; but let him glorify [[people/YHVH|God]] in this matter. ^16

For the time has come for judgment to begin with the household of [[people/YHVH|God]].  If it begins first with us, what will happen to those who don't obey the Good News of God? ^17

"If it is hard for the righteous to be saved, what will happen to the ungodly and the sinner?"{Proverbs 11:31} ^18

Therefore let them also who suffer according to the will of [[people/YHVH|God]] in doing good entrust their souls to him, as to a faithful [[people/YHVH|Creator]]. ^19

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