---
type: chapter
book: Romans 
book_id: 45 
chapter: 13
verses: 14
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
## Chapter 13
Let every soul be in subjection to the higher authorities, for there is no authority except from [[people/YHVH|God]], and those who exist are ordained by God. ^1

Therefore he who resists the authority, withstands the ordinance of [[people/YHVH|God]]; and those who withstand will receive to themselves judgment. ^2

For rulers are not a terror to the good work, but to the evil. Do you desire to have no fear of the authority? Do that which is good, and you will have praise from the same, ^3

for he is a servant of [[people/YHVH|God]] to you for good.  But if you do that which is evil, be afraid, for he doesn't bear the sword in vain; for he is a servant of God, an avenger for wrath to him who does evil. ^4

Therefore you need to be in subjection, not only because of the wrath, but also for conscience' sake. ^5

For this reason you also pay taxes, for they are servants of [[people/YHVH|God]]'s service, attending continually on this very thing. ^6

Give therefore to everyone what you owe:  taxes to whom taxes are due; customs to whom customs; respect to whom respect; honor to whom honor. ^7

Owe no one anything, except to love one another; for he who loves his neighbor has fulfilled the law. ^8

For the commandments, "You shall not commit adultery," "You shall not murder," "You shall not steal," "You shall not give false testimony," "You shall not covet,"{TR adds "You shall not give false testimony,"}{Exodus 20:13-15,17; Deuteronomy 5:17-19,21} and whatever other commandments there are, are all summed up in this saying, namely, "You shall love your neighbor as yourself."{Leviticus 19:18} ^9

Love doesn't harm a neighbor.  Love therefore is the fulfillment of the law. ^10

Do this, knowing the time, that it is already time for you to awaken out of sleep, for salvation is now nearer to us than when we first believed. ^11

The night is far gone, and the day is near.  Let's therefore throw off the works of darkness, and let's put on the armor of light. ^12

Let us walk properly, as in the day; not in reveling and drunkenness, not in sexual promiscuity and lustful acts, and not in strife and jealousy. ^13

But put on the [[people/YHVH|Lord Jesus Christ]], and make no provision for the flesh, for its lusts. ^14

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