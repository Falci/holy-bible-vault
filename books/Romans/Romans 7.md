---
type: chapter
book: Romans 
book_id: 45 
chapter: 7
verses: 25
---
# Romans 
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
## Chapter 7
Or don't you know, brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} (for I speak to men who know the law), that the law has dominion over a man for as long as he lives? ^1

For the woman that has a husband is bound by law to the husband while he lives, but if the husband dies, she is discharged from the law of the husband. ^2

So then if, while the husband lives, she is joined to another man, she would be called an adulteress.  But if the husband dies, she is free from the law, so that she is no adulteress, though she is joined to another man. ^3

Therefore, my brothers, you also were made dead to the law through the body of [[people/YHVH|Christ]], that you would be joined to another, to him who was raised from the dead, that we might bring forth fruit to [[people/YHVH|God]]. ^4

For when we were in the flesh, the sinful passions which were through the law, worked in our members to bring forth fruit to death. ^5

But now we have been discharged from the law, having died to that in which we were held; so that we serve in newness of the spirit, and not in oldness of the letter. ^6

What shall we say then?  Is the law sin?  May it never be! However, I wouldn't have known sin, except through the law. For I wouldn't have known coveting, unless the law had said, "You shall not covet."{Exodus 20:17; Deuteronomy 5:21} ^7

But sin, finding occasion through the commandment, produced in me all kinds of coveting.  For apart from the law, sin is dead. ^8

I was alive apart from the law once, but when the commandment came, sin revived, and I died. ^9

The commandment, which was for life, this I found to be for death; ^10

for sin, finding occasion through the commandment, deceived me, and through it killed me. ^11

Therefore the law indeed is holy, and the commandment holy, and righteous, and good. ^12

Did then that which is good become death to me?  May it never be! But sin, that it might be shown to be sin, by working death to me through that which is good; that through the commandment sin might become exceeding sinful. ^13

For we know that the law is spiritual, but I am fleshly, sold under sin. ^14

For I don't know what I am doing.  For I don't practice what I desire to do; but what I hate, that I do. ^15

But if what I don't desire, that I do, I consent to the law that it is good. ^16

So now it is no more I that do it, but sin which dwells in me. ^17

For I know that in me, that is, in my flesh, dwells no good thing. For desire is present with me, but I don't find it doing that which is good. ^18

For the good which I desire, I don't do; but the evil which I don't desire, that I practice. ^19

But if what I don't desire, that I do, it is no more I that do it, but sin which dwells in me. ^20

I find then the law, that, to me, while I desire to do good, evil is present. ^21

For I delight in [[people/YHVH|God]]'s law after the inward man, ^22

but I see a different law in my members, warring against the law of my mind, and bringing me into captivity under the law of sin which is in my members. ^23

What a wretched man I am!  Who will deliver me out of the body of this death? ^24

I thank [[people/YHVH_2|God]] through [[people/YHVH|Jesus Christ]], our [[people/YHVH|Lord]]!  So then with the mind, I myself serve God's law, but with the flesh, the sin's law. ^25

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