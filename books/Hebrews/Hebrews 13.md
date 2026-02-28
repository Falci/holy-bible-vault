---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 13
verses: 25
---
# Hebrews 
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
## Chapter 13
Let brotherly love continue. ^1

Don't forget to show hospitality to strangers, for in doing so, some have entertained angels without knowing it. ^2

Remember those who are in bonds, as bound with them; and those who are ill-treated, since you are also in the body. ^3

Let marriage be held in honor among all, and let the bed be undefiled:  but [[people/YHVH|God]] will judge the sexually immoral and adulterers. ^4

Be free from the love of money, content with such things as you have, for he has said, "I will in no way leave you, neither will I in any way forsake you."{Deuteronomy 31:6} ^5

So that with good courage we say, "The Lord is my helper. I will not fear.  What can man do to me?"{Psalm 118:6-7} ^6

Remember your leaders, men who spoke to you the word of [[people/YHVH|God]], and considering the results of their conduct, imitate their faith. ^7

[[people/YHVH|Jesus Christ]] is the same yesterday, today, and forever. ^8

Don't be carried away by various and strange teachings, for it is good that the heart be established by grace, not by food, through which those who were so occupied were not benefited. ^9

We have an altar from which those who serve the holy tabernacle have no right to eat. ^10

For the bodies of those animals, whose blood is brought into the holy place by the high priest as an offering for sin, are burned outside of the camp.{Leviticus 16:27} ^11

Therefore [[people/YHVH|Jesus]] also, that he might sanctify the people through his own blood, suffered outside of the gate. ^12

Let us therefore go out to him outside of the camp, bearing his reproach. ^13

For we don't have here an enduring city, but we seek that which is to come. ^14

Through him, then, let us offer up a sacrifice of praise to [[people/YHVH_2|God]]{Psalm 50:23} continually, that is, the fruit of lips which proclaim allegiance to his name. ^15

But don't forget to be doing good and sharing, for with such sacrifices [[people/YHVH_2|God]] is well pleased. ^16

Obey your leaders and submit to them, for they watch on behalf of your souls, as those who will give account, that they may do this with joy, and not with groaning, for that would be unprofitable for you. ^17

Pray for us, for we are persuaded that we have a good conscience, desiring to live honorably in all things. ^18

I strongly urge you to do this, that I may be restored to you sooner. ^19

Now may the [[people/YHVH|God of peace]], who brought again from the dead the great shepherd of the sheep with the blood of an eternal covenant, our Lord Jesus, ^20

make you complete in every good work to do his will, working in you that which is well pleasing in his sight, through Jesus Christ, to whom be the glory forever and ever.  Amen. ^21

But I exhort you, brothers, endure the word of exhortation, for I have written to you in few words. ^22

Know that our brother [[people/Timothy|Timothy]] has been freed, with whom, if he comes shortly, I will see you. ^23

Greet all of your leaders and all the saints. The Italians greet you. ^24

Grace be with you all.  Amen. ^25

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