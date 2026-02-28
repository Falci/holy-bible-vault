---
type: chapter
book: 1 Peter 
book_id: 60 
chapter: 3
verses: 22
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
## Chapter 3
In like manner, wives, be in subjection to your own husbands; so that, even if any don't obey the Word, they may be won by the behavior of their wives without a word; ^1

seeing your pure behavior in fear. ^2

Let your beauty be not just the outward adorning of braiding the hair, and of wearing jewels of gold, or of putting on fine clothing; ^3

but in the hidden person of the heart, in the incorruptible adornment of a gentle and quiet spirit, which is in the sight of [[people/YHVH|God]] very precious. ^4

For this is how the holy women before, who hoped in [[people/YHVH|God]] also adorned themselves, being in subjection to their own husbands: ^5

as [[people/Sarai|Sarah]] obeyed [[people/Abram|Abraham]], calling him lord, whose children you now are, if you do well, and are not put in fear by any terror. ^6

You husbands, in like manner, live with your wives according to knowledge, giving honor to the woman, as to the weaker vessel, as being also joint heirs of the grace of life; that your prayers may not be hindered. ^7

Finally, be all like-minded, compassionate, loving as brothers, tenderhearted, courteous, ^8

not rendering evil for evil, or reviling for reviling; but instead blessing; knowing that to this were you called, that you may inherit a blessing. ^9

For, "He who would love life, and see good days, let him keep his tongue from evil, and his lips from speaking deceit. ^10

Let him turn away from evil, and do good.  Let him seek peace, and pursue it. ^11

For the eyes of the Lord are on the righteous, and his ears open to their prayer; but the face of the Lord is against those who do evil."{Psalm 34:12-16} ^12

Now who is he who will harm you, if you become imitators of that which is good? ^13

But even if you should suffer for righteousness' sake, you are blessed.  "Don't fear what they fear, neither be troubled."{Isaiah 8:12} ^14

But sanctify the [[people/YHVH|Lord]] God in your hearts; and always be ready to give an answer to everyone who asks you a reason concerning the hope that is in you, with humility and fear: ^15

having a good conscience; that, while you are spoken against as evildoers, they may be disappointed who curse your good manner of life in [[people/YHVH|Christ]]. ^16

For it is better, if it is [[people/YHVH|God]]'s will, that you suffer for doing well than for doing evil. ^17

Because [[people/YHVH|Christ]] also suffered for sins once, the righteous for the unrighteous, that he might bring you to [[people/YHVH|God]]; being put to death in the flesh, but made alive in the spirit; ^18

in which he also went and preached to the spirits in prison, ^19

who before were disobedient, when [[people/YHVH|God]] waited patiently in the days of [[people/Noah|Noah]], while the ark was being built. In it, few, that is, eight souls, were saved through water. ^20

This is a symbol of baptism, which now saves you-- not the putting away of the filth of the flesh, but the answer of a good conscience toward [[people/YHVH|God]], through the resurrection of [[people/YHVH|Jesus Christ]], ^21

who is at the right hand of [[people/YHVH_2|God]], having gone into heaven, angels and authorities and powers being made subject to him. ^22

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