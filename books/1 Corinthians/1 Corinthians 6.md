---
type: chapter
book: 1 Corinthians 
book_id: 46 
chapter: 6
verses: 20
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
## Chapter 6
Dare any of you, having a matter against his neighbor, go to law before the unrighteous, and not before the saints? ^1

Don't you know that the saints will judge the world? And if the world is judged by you, are you unworthy to judge the smallest matters? ^2

Don't you know that we will judge angels?  How much more, things that pertain to this life? ^3

If then, you have to judge things pertaining to this life, do you set them to judge who are of no account in the assembly? ^4

I say this to move you to shame.  Isn't there even one wise man among you who would be able to decide between his brothers? ^5

But brother goes to law with brother, and that before unbelievers! ^6

Therefore it is already altogether a defect in you, that you have lawsuits one with another.  Why not rather be wronged? Why not rather be defrauded? ^7

No, but you yourselves do wrong, and defraud, and that against your brothers. ^8

Or don't you know that the unrighteous will not inherit the Kingdom of [[people/YHVH|God]]?  Don't be deceived.  Neither the sexually immoral, nor idolaters, nor adulterers, nor male prostitutes, nor homosexuals, ^9

nor thieves, nor covetous, nor drunkards, nor slanderers, nor extortioners, will inherit the Kingdom of [[people/YHVH|God]]. ^10

Such were some of you, but you were washed.  But you were sanctified. But you were justified in the name of the Lord Jesus, and in the Spirit of our [[people/YHVH|God]]. ^11

"All things are lawful for me," but not all things are expedient. "All things are lawful for me," but I will not be brought under the power of anything. ^12

"Foods for the belly, and the belly for foods," but [[people/YHVH|God]] will bring to nothing both it and them. But the body is not for sexual immorality, but for the [[people/YHVH|Lord]]; and the Lord for the body. ^13

Now [[people/YHVH|God]] raised up the [[people/YHVH|Lord]], and will also raise us up by his power. ^14

Don't you know that your bodies are members of [[people/YHVH|Christ]]?  Shall I then take the members of Christ, and make them members of a prostitute? May it never be! ^15

Or don't you know that he who is joined to a prostitute is one body? For, "The two," says he, "will become one flesh."{Genesis 2:24} ^16

But he who is joined to the [[people/YHVH|Lord]] is one spirit. ^17

Flee sexual immorality!  "Every sin that a man does is outside the body," but he who commits sexual immorality sins against his own body. ^18

Or don't you know that your body is a temple of the Holy Spirit which is in you, which you have from [[people/YHVH|God]]?  You are not your own, ^19

for you were bought with a price.  Therefore glorify [[people/YHVH|God]] in your body and in your spirit, which are God's. ^20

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